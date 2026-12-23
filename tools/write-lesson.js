#!/usr/bin/env node
/*
  Turns a small content file into a lesson page, so a rewrite only has to supply the words.

    node tools/write-lesson.js content.js      write one lesson (format: tools/REWRITE_GUIDE.md)
    node tools/write-lesson.js --finish <course>   after all lessons: drop the draft mark, sync glossary

  It runs the Python samples and pastes their real output, records trace values, checks that each
  lab's starter fails and its solution passes, that links open, and that quiz answers are fair.
  Nothing is written if a check fails.
*/
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, t) => fs.writeFileSync(path.join(ROOT, f), t);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function fail(msg) { throw new Error(msg); }

function lessonsOf(course) {
  const window = {};
  new Function("window", read(`courses/${course}/lessons.js`))(window);
  return window;
}

/* Run Python in an empty folder; `files` are modules the code may import. */
function python(code, files = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lesson-"));
  try {
    for (const [name, text] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), text);
    fs.writeFileSync(path.join(dir, "main.py"), code);
    return execFileSync("python3", ["main.py"], { cwd: dir, encoding: "utf8", timeout: 10000, stdio: ["ignore", "pipe", "pipe"] });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

/* One step per line that changed a watched variable. */
const TRACER = `import sys, json, io, contextlib
source, watch = open("traced.py").read(), json.load(open("watch.json"))
steps, last, prev = [], {}, {}
def note(frame):
    line = prev.get(frame)
    if line is None: return
    changed = {}
    for name in watch:
        if name in frame.f_locals:
            value = repr(frame.f_locals[name])
            if last.get(name) != value:
                changed[name] = last[name] = value
    if changed: steps.append({"line": line, "vars": changed})
def trace(frame, event, arg):
    if frame.f_code.co_filename != "traced.py": return None
    if event in ("line", "return"):
        note(frame)
        prev[frame] = frame.f_lineno - 1
    return trace
code = compile(source, "traced.py", "exec")
with contextlib.redirect_stdout(io.StringIO()):
    sys.settrace(trace)
    exec(code, {"__name__": "traced"})
    sys.settrace(None)
print(json.dumps(steps))`;

function traceSteps({ code, watch, files }) {
  const out = python(TRACER, { ...files, "traced.py": code, "watch.json": JSON.stringify(watch) });
  const steps = JSON.parse(out);
  if (!steps.length || steps.length > 14) fail(`trace has ${steps.length} steps (want 1-14); change \`watch\` or shorten the code`);
  return steps.map((s) => ({ line: s.line, vars: Object.fromEntries(Object.entries(s.vars).map(([k, v]) => [k, esc(v)])) }));
}

function checkLab(lab) {
  const run = (program) => {
    const tests = lab.tests.map((t) => `exec(${JSON.stringify(t.code)}, ns)`).join("\n");
    python(`import io, contextlib
source = open("program.py").read()
out = io.StringIO()
ns = {"__name__": "__main__"}
with contextlib.redirect_stdout(out):
    exec(source, ns)
ns["output"], ns["source"] = out.getvalue(), source
${tests}`, { ...lab.files, "program.py": program });
  };
  try { run(lab.solution); } catch (e) { fail("lab solution fails its tests:\n" + (e.stderr || e.message)); }
  let starterPasses = true;
  try { run(lab.starter); } catch { starterPasses = false; }
  if (starterPasses) fail("lab starter already passes; the learner has nothing to do");
}

function checkQuiz(quiz) {
  if (!Array.isArray(quiz) || quiz.length < 4) fail("need at least 4 quiz questions");
  const choice = quiz.filter((q) => !q.type);
  const longest = choice.filter((q) => q.a[q.c].length > Math.max(...q.a.filter((_, i) => i !== q.c).map((a) => a.length)));
  if (longest.length > choice.length / 2) fail("the right answer is the longest in most questions: " + longest.map((q) => q.q).join(" | "));
  if (choice.length > 2 && new Set(choice.map((q) => q.c)).size < 2) fail("the right answer is always in the same place");
}

async function checkLinks(html) {
  for (const [, url] of html.matchAll(/href="(https?:[^"]+)"/g)) {
    let status;
    try { status = (await fetch(url, { signal: AbortSignal.timeout(20000) })).status; } catch (e) { status = e.message; }
    if (status !== 200) fail(`link does not open (${status}): ${url}`);
  }
}

function render(c) {
  const widgets = [];
  const codeBlock = (lang, code) => `  <pre><code data-lang="${lang}">${esc(code.replace(/\n+$/, ""))}</code></pre>`;
  const widget = ({ widget: type, ...opts }) => {
    const id = `${type}${widgets.length + 1}`;
    if (type === "trace") {
      const steps = traceSteps(opts);
      opts = { label: opts.label, code: opts.code.replace(/\n+$/, "").split("\n"), steps };
    }
    if (type === "lab") checkLab(opts);
    widgets.push(`  TeachWidgets.${type}("#${id}", ${JSON.stringify(opts, null, 2)});`);
    return `  <div id="${id}"></div>`;
  };
  const block = (b) => {
    if (typeof b === "string") return b;
    if (b.widget) return widget(b);
    if (b.py) {
      const out = python(b.py, b.files).replace(/\n+$/, "");
      return codeBlock("python", b.py) + (out ? "\n" + codeBlock("text", out) : "");
    }
    if (b.code) return codeBlock(b.lang || "text", b.code);
    fail("unknown block: " + JSON.stringify(b).slice(0, 80));
  };
  let n = 0;
  const heading = (title) => `\n  <h2><span class="n">${++n}</span>${title}</h2>`;
  const body = c.sections.map((s) => heading(s.title) + "\n" + s.body.map(block).join("\n")).join("\n");
  checkQuiz(c.quiz);
  const num = String(c.n).padStart(2, "0");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Lesson ${num} — ${esc(c.lesson.title)}</title>
<link rel="icon" type="image/svg+xml" href="../../../assets/icons/favicon.svg">
<link rel="stylesheet" href="../../../assets/css/tokens.css">
<link rel="stylesheet" href="../../../assets/css/components.css">
</head>
<body class="lesson-body" data-course="${c.course}" data-lesson="${c.n}" data-lesson-id="${c.lesson.id}">

<div class="readbar"><div class="fill" id="readFill"></div></div>
<div class="readpill"><span class="dot"></span><span id="readPct">0%</span></div>

<div class="lesson-wrap">

  <div class="lesson-top">
    <a class="lesson-back" href="../course.html">← Course map</a>
    <span class="lesson-progress-mini">
      <span class="track"><i id="miniFill"></i></span>
      <span id="miniPct">0%</span>
    </span>
  </div>

  <span class="lesson-kicker"><span class="n">Lesson ${num}</span> · ${esc(c.lesson.topic)}</span>

  <h1 class="lesson-title">${esc(c.lesson.title)}</h1>
  <p class="lesson-lede">${c.lede}</p>

  <div class="lesson-meta">
    <span><b>Time</b> ~${c.minutes} min</span>
    <span><b>Win</b> ${c.win}</span>
    <span><b>Mission link</b> ${c.mission}</span>
  </div>
${body}

  <div class="win">
    <h3>✓ Your win for today</h3>
    <p>${c.summary}</p>
  </div>
${heading("Check yourself")}
  <p>Answer from memory, without scrolling back up.</p>
  <div id="quiz"></div>
${heading("Do this next")}
  <ol>
${c.next.map((li) => `    <li>${li}</li>`).join("\n")}
  </ol>

  <div class="note">
    <span class="note-label">Primary source</span>
    ${c.source}
  </div>

  <div class="ask-teacher">
    <b>Stuck, or curious?</b> Ask Labby anything: "${c.ask[0]}", "${c.ask[1]}". There are no bad questions here.
  </div>

  <div id="lessonNav"></div>

  <div class="course-map">
    <h3>Course map</h3>
    <div id="courseMap"></div>
  </div>

</div>

<script src="../../../assets/js/icons.js"></script>
<script src="../lessons.js"></script>
<script src="../../../assets/js/teach/lesson-engine.js"></script>
<script src="../../../assets/js/teach/quiz.js"></script>
<script src="../../../assets/js/teach/widgets.js"></script>
<script>
${widgets.join("\n\n").replace(/<\//g, "<\\/")}

  TeachQuiz.mount("#quiz", ${JSON.stringify(c.quiz, null, 2).replace(/<\//g, "<\\/")});
</script>
</body>
</html>
`;
}

/* Remove the draft mark and copy the course's glossary definitions to the site glossary. */
function finish(course) {
  let data = read("data/courses.js");
  const href = data.indexOf(`href: "courses/${course}/course.html"`);
  if (href < 0) fail("no such course: " + course);
  const mark = data.lastIndexOf("draft: true, ", href);
  if (mark >= 0 && href - mark < 80) data = data.slice(0, mark) + data.slice(mark + "draft: true, ".length);
  write("data/courses.js", data);

  const page = `courses/${course}/course.html`;
  write(page, read(page).replace(/ *<div class="note warn">\s*<span class="note-label">Draft<\/span>[\s\S]*?<\/div>\n/, ""));

  let glossary = read("data/glossary.js"), synced = 0;
  for (const t of (lessonsOf(course).TeachGlossary || []).flatMap((s) => s.terms)) {
    const entry = new RegExp(`("term": ${JSON.stringify(t.term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")},\\s*"def": )"(?:[^"\\\\]|\\\\.)*"(,\\s*"course": "${course}",)`);
    glossary = glossary.replace(entry, (_, a, b) => (synced++, a + JSON.stringify(t.def) + b));
  }
  write("data/glossary.js", glossary);
  console.log(`${course}: draft mark removed, ${synced} glossary definitions synced`);
}

async function main() {
  const [arg, course] = process.argv.slice(2);
  if (arg === "--finish") return finish(course);
  const c = require(path.resolve(arg));
  c.lesson = lessonsOf(c.course).TeachLessons.find((l) => l.n === c.n) || fail("no such lesson");
  const html = render(c);
  await checkLinks(html);
  write(`courses/${c.course}/${c.lesson.file}`, html);
  console.log("wrote " + c.lesson.file);
}

main().catch((e) => { console.error("FAILED: " + e.message); process.exit(1); });
