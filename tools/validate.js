#!/usr/bin/env node
/* ============================================================
   Concept Lab — data validator
   ------------------------------------------------------------
   Dev-only consistency check for the data files. Not loaded by
   any page; run it by hand before committing data changes.

     node tools/validate.js

   Exits 0 when everything is consistent, 1 when problems are
   found. Checks:
     - every course has the required fields
     - course ids are unique
     - course `num` values are unique and contiguous from 1
     - status is one of live | in-progress | planned (or legacy soon)
     - the lesson count in `meta` matches the lesson list
     - the `draft` flag matches the "Being rebuilt" notice on the course page
     - stageArt / stage names are known variants
     - prereq / related / paths references resolve
     - path steps resolve to real course ids
     - glossary course + section references resolve
     - concept entries have the required fields
     - live courses' href / lessons.href point at real files
     - every lesson's quiz has exactly 4 questions
     - every quiz question has options, a real answer and, where it
       gives reasons, one for each wrong option
     - every lesson's inline script parses
     - trace values are plain text, without HTML codes
     - the pages at the old addresses of moved courses are current,
       and the sitemap leaves them out
     - every widget mount call has a matching empty <div id="…">
     - finished courses contain no template filler, and every lesson
       links its primary source
     - courses and paths marked `rebuilt: true` keep the quality rules
       in course-quality.js
     - blog articles are unique and link at least one source
     - the quiz shuffle keeps the correct answer correct and moves
       each reason with its option
   ============================================================ */

"use strict";

const path = require("path");
const fs = require("fs");
const vm = require("vm");
const { readQuiz, measure, courseProblems, pathProblems } = require("./course-quality.js");

const ROOT = path.resolve(__dirname, "..");
const DATA = path.join(ROOT, "data");

/* Load a data file that assigns to window.<NAME>. */
function loadData(file, name) {
  const src = fs.readFileSync(path.join(DATA, file), "utf8");
  const sandbox = { window: {} };
  const fn = new Function("window", src + "\n;return window." + name + ";");
  return fn(sandbox.window) || [];
}

const COURSES = loadData("courses.js", "COURSES");
const PATHS = loadData("paths.js", "PATHS");
const GLOSSARY = loadData("glossary.js", "GLOSSARY");

const problems = [];
function fail(msg) { problems.push(msg); }

/* Known stage-art variants (mirror of STAGE_ART in render.js). */
const STAGE_ART = new Set([
  "code", "code-sweep", "code-pulse", "bars", "bars-nodes", "layers",
  "layers-orbit", "globe", "globe-nodes", "pulse", "pulse-nodes", "term",
  "term-layers", "flow", "gear-flow", "shield-pulse", "net-sweep", "orbit-nodes"
]);

const STATUS = new Set(["live", "in-progress", "planned", "soon"]);

/* ---------- courses ---------- */

const ids = new Set();
const icons = new Map();
const SPRITE = fs.readFileSync(path.join(ROOT, "assets/js/icons.js"), "utf8");
const SUBJECTS = new Set(
  (fs.readFileSync(path.join(ROOT, "assets/js/render.js"), "utf8")
    .match(/\["#[0-9a-f]{6}", "([a-z -]+)"\]/g) || [])
    .flatMap((row) => row.split('"')[3].split(" "))
);
const nums = [];
const byId = {};

COURSES.forEach((c, i) => {
  const where = "courses[" + i + "] " + (c.id || "(no id)");

  ["id", "title", "icon", "tag", "category", "desc", "status"].forEach((f) => {
    if (c[f] == null) fail(where + ": missing required field `" + f + "`");
  });

  if (c.id) {
    if (ids.has(c.id)) fail(where + ": duplicate course id");
    ids.add(c.id);
    byId[c.id] = c;
  }

  if (typeof c.num === "number") nums.push(c.num);

  if (c.status && !STATUS.has(c.status)) {
    fail(where + ": unknown status `" + c.status + "`");
  }

  const art = c.stage || c.stageArt;
  if (art && !STAGE_ART.has(art)) {
    fail(where + ": unknown stage art `" + art + "`");
  }

  if (c.icon) {
    if (icons.has(c.icon)) fail(where + ": icon `" + c.icon + "` is already used by " + icons.get(c.icon));
    icons.set(c.icon, c.id);
    if (!SPRITE.includes("id=\"tb-" + c.icon + "\"")) {
      fail(where + ": icon `" + c.icon + "` is not in assets/js/icons.js");
    }
  }
  if (c.category && !SUBJECTS.has(c.category)) {
    fail(where + ": category `" + c.category + "` has no colour in render.js");
  }

  /* the catalogue flag and the notice on the course page must agree */
  const hubPath = path.join(ROOT, "courses", c.id, "course.html");
  if (fs.existsSync(hubPath)) {
    const hasNotice = fs.readFileSync(hubPath, "utf8").includes('<span class="note-label">Being rebuilt</span>');
    if (hasNotice !== Boolean(c.draft)) {
      fail(where + ": `draft` flag and the \"Being rebuilt\" notice on course.html do not match");
    }
  }

  /* live courses must point at files that exist */
  if (c.status === "live") {
    if (c.href && !fs.existsSync(path.join(ROOT, c.href))) {
      fail(where + ": href -> missing file `" + c.href + "`");
    }
    if (c.lessons && c.lessons.href && !fs.existsSync(path.join(ROOT, c.lessons.href))) {
      fail(where + ": lessons.href -> missing file `" + c.lessons.href + "`");
    }
    if (c.glossary && !fs.existsSync(path.join(ROOT, c.glossary))) {
      fail(where + ": glossary -> missing file `" + c.glossary + "`");
    }
  }
});

/* num uniqueness + contiguity */
const seenNum = new Set();
nums.forEach((n) => {
  if (seenNum.has(n)) fail("duplicate course num " + n);
  seenNum.add(n);
});
if (nums.length) {
  const max = Math.max(...nums);
  for (let n = 1; n <= max; n++) {
    if (!seenNum.has(n)) fail("missing course num " + n + " (gap in numbering)");
  }
}

/* ---------- lesson index ---------- */

/* moved courses: the pages at the old addresses are current, and only the new ones are in the sitemap */
const moved = require("./build-moved.js");
try {
  const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  const pages = moved.build(ROOT);
  Object.entries(pages).forEach(([file, html]) => {
    const full = path.join(ROOT, file);
    if (!fs.existsSync(full) || fs.readFileSync(full, "utf8") !== html) fail(file + " is out of date: run node tools/build-moved.js");
    if (sitemap.includes("/" + file + "<")) fail("sitemap.xml lists the old address " + file + ": run node tools/build-sitemap.js");
  });
} catch (e) {
  fail(e.message);
}

const lessonIndex = require("./build-lesson-index.js");
if (!fs.existsSync(lessonIndex.OUT) || fs.readFileSync(lessonIndex.OUT, "utf8") !== lessonIndex.build()) {
  fail("data/lessons.js is out of date: run node tools/build-lesson-index.js");
}

const passages = require("./build-passages.js");
if (!fs.existsSync(passages.OUT) || fs.readFileSync(passages.OUT, "utf8") !== passages.build()) {
  fail("data/passages.js is out of date: run node tools/build-passages.js");
}

/* ---------- references ---------- */

function checkRefs(course, field) {
  (course[field] || []).forEach((ref) => {
    if (!ids.has(ref)) fail(course.id + ": " + field + " -> unknown course `" + ref + "`");
  });
}

COURSES.forEach((c) => {
  checkRefs(c, "prereq");
  checkRefs(c, "related");
});

/* ---------- paths ---------- */

const pathIds = new Set();
let oldPaths = 0;
PATHS.forEach((p, i) => {
  const where = "paths[" + i + "] " + (p.id || "(no id)");
  ["id", "title", "emoji", "desc", "steps"].forEach((f) => {
    if (p[f] == null) fail(where + ": missing required field `" + f + "`");
  });
  if (p.id) {
    if (pathIds.has(p.id)) fail(where + ": duplicate path id");
    pathIds.add(p.id);
  }
  (p.steps || []).forEach((s) => {
    if (!ids.has(s)) fail(where + ": step -> unknown course `" + s + "`");
  });
  (p.before || []).forEach((s) => {
    if (!ids.has(s)) fail(where + ": before -> unknown course `" + s + "`");
  });
  const outOfOrder = pathProblems({ ...p, steps: p.steps || [] }, byId);
  if (p.rebuilt) outOfOrder.forEach((msg) => fail(where + ": " + msg));
  else if (outOfOrder.length) oldPaths++;
});

/* course.paths references path ids (not course ids) */
COURSES.forEach((c) => {
  (c.paths || []).forEach((ref) => {
    if (!pathIds.has(ref)) fail(c.id + ": paths -> unknown path `" + ref + "`");
  });
});

/* ---------- glossary ---------- */

if (require("./build-glossary.js").build() !== fs.readFileSync(path.join(ROOT, "data", "glossary.js"), "utf8")) {
  fail("data/glossary.js is out of date: run node tools/build-glossary.js");
}

GLOSSARY.forEach((g, i) => {
  const where = "glossary[" + i + "] " + (g.term || "(no term)");
  ["term", "def", "course", "section"].forEach((f) => {
    if (g[f] == null) fail(where + ": missing required field `" + f + "`");
  });
  const c = byId[g.course];
  if (!c) {
    fail(where + ": unknown course `" + g.course + "`");
  } else if (c.sections && !c.sections.some((s) => s.id === g.section)) {
    fail(where + ": " + g.course + "#" + g.section + " has no such section");
  }
});

/* ---------- course manifests (lessons + glossary) ----------
   A live course's own manifest is the single source of truth for its
   term list. Validate that every glossary term points at a lesson that
   actually exists in that course, so a term can never link to a lesson
   that was renamed or removed. */

COURSES.filter((c) => c.status === "live").forEach((c) => {
  const manifestPath = path.join(ROOT, "courses", c.id, "lessons.js");
  if (!fs.existsSync(manifestPath)) {
    fail(c.id + ": live course has no manifest at courses/" + c.id + "/lessons.js");
    return;
  }
  const src = fs.readFileSync(manifestPath, "utf8");
  let lessons = [];
  let groups = [];
  try {
    lessons = new Function("window", src + ";return window.TeachLessons || [];")({}) || [];
    groups = new Function("window", src + ";return window.TeachGlossary || [];")({}) || [];
  } catch (e) {
    fail(c.id + ": manifest failed to evaluate — " + e.message);
    return;
  }

  /* the site adds these counts up, so they must match the lessons a learner can open */
  const stated = Number((String(c.meta).match(/(\d+)\s+lessons/) || [])[1]);
  if (stated !== lessons.length) {
    fail(c.id + ": meta says " + stated + " lessons, the manifest lists " + lessons.length);
  }

  const lessonNums = new Set(lessons.map((l) => l.n));
  lessons.forEach((l, i) => {
    const where = c.id + " lessons[" + i + "] " + (l.id || "(no id)");
    ["n", "id", "file", "title"].forEach((f) => {
      if (l[f] == null) fail(where + ": missing required field `" + f + "`");
    });
    if (l.file && !fs.existsSync(path.join(ROOT, "courses", c.id, l.file))) {
      fail(where + ": file -> missing `courses/" + c.id + "/" + l.file + "`");
    }
  });

  /* a term the lessons never use cannot be linked from them */
  const unescape = (s) => s.replace(/<[^>]*>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").toLowerCase();
  const text = lessons.map((l) => path.join(ROOT, "courses", c.id, l.file || "")).filter((f) => fs.existsSync(f))
    .map((f) => unescape(fs.readFileSync(f, "utf8").replace(/<head[\s\S]*?<\/head>/, ""))).join("\n");
  groups.forEach((grp) => (grp.terms || []).forEach((t) => {
    const names = [...unescape(t.term || "").split(/ \/ | \(|\)/), ...(t.as || []).map(unescape)];
    if (!names.some((n) => n.trim().length > 1 && text.includes(n.trim()))) {
      fail(c.id + ": glossary term `" + t.term + "` is in no lesson; use a word the lessons use, or list one in `as`");
    }
  }));

  groups.forEach((grp, gi) => {
    const gwhere = c.id + " glossary[" + gi + "] " + (grp.id || "(no id)");
    if (!grp.id) fail(gwhere + ": missing group id");
    if (!grp.title) fail(gwhere + ": missing group title");
    (grp.terms || []).forEach((t, ti) => {
      const twhere = gwhere + " term[" + ti + "] " + (t.term || "(no term)");
      ["term", "def"].forEach((f) => {
        if (t[f] == null) fail(twhere + ": missing required field `" + f + "`");
      });
      if (t.lesson != null && !lessonNums.has(t.lesson)) {
        fail(twhere + ": lesson " + t.lesson + " is not in the manifest");
      }
    });
  });
});

/* ---------- lesson content (quiz + widgets) ----------
   The two bugs that repeatedly slip through manual review are:
     (a) a quiz with the wrong number of questions or a question with no
         options, and
     (b) a widget mounted into an id whose empty <div> was never added.
   Neither is caught by the data checks above, so parse each lesson's
   inline <script> and assert both. */

const QUIZ_QUESTIONS = 4;

/* What is wrong with one question, or "". */
function quizProblem(it) {
  const filled = (v) => typeof v === "string" && v.trim() !== "";
  if (!filled(it.q)) return "has no text";
  if (it.type && it.type !== "bug" && it.type !== "order") return "has an unknown type \"" + it.type + "\"";
  if (!Array.isArray(it.a) || it.a.length < 2 || !it.a.every(filled)) return "needs at least two options, none empty";
  if (it.code && !(Array.isArray(it.code) && it.code.length)) return "needs `code` as a list of lines";
  if (it.type === "order") return new Set(it.a).size < it.a.length ? "repeats a step" : "";
  if (!Number.isInteger(it.c) || !it.a[it.c]) return "has no right answer: `c` is " + it.c;
  if (it.reasons && (it.reasons.length !== it.a.length || !it.reasons.every((r, i) => i === it.c || filled(r)))) {
    return "needs one reason for each wrong option";
  }
  return "";
}

/* One syntax error in a lesson's inline script removes its widgets and quiz. */
function checkInlineScripts(where, html) {
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
    try { new vm.Script(m[1]); }
    catch (e) { fail(where + ": script does not parse: " + e.message); }
  }
}

/* Every TeachWidgets.<name>("#id", …) call needs a matching <div id="id">. */
function checkWidgetMounts(where, src) {
  const callRe = /TeachWidgets\.\w+\s*\(\s*"#([\w-]+)"/g;
  let m;
  const seen = new Set();
  while ((m = callRe.exec(src))) {
    const id = m[1];
    if (seen.has(id)) continue;
    seen.add(id);
    const divRe = new RegExp('<div[^>]*\\bid\\s*=\\s*"' + id + '"');
    if (!divRe.test(src)) {
      fail(where + ": widget mounts #" + id + " but no <div id=\"" + id + "\"> exists");
    }
  }
}

/* Trace values are shown as plain text, so "&lt;" would appear as typed. */
function checkTraces(where, html) {
  const trace = (id, cfg) => cfg.steps.forEach((s) => Object.entries(s.vars || {}).forEach(([k, v]) => {
    if (/&(lt|gt|amp|quot|#\d+);/.test(k + v)) fail(where + ": trace value `" + v + "` has an HTML code; write the character itself");
  }));
  const TeachWidgets = new Proxy({ trace }, { get: (t, name) => t[name] || (() => {}) });
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
    try { vm.runInNewContext(m[1], { window: {}, TeachWidgets, TeachQuiz: { mount() {} } }); }
    catch (e) { fail(where + ": script does not run: " + e.message); }
  }
}

/* Phrases left by the old course generator. */
const FILLER = [
  "def execute_flow",
  "Industry standards and best practices for",
  "Audit your project code and identify where",
  "Author a unit test or verification script exercising",
  "Document team architectural conventions",
  "across modern software engineering"
];
const oldCourses = { any: 0, longest: 0, labs: 0, plain: 0, filler: 0 };

function checkFiller(where, html) {
  const found = FILLER.filter((p) => html.includes(p));
  const source = (html.match(/Primary source<\/span>([\s\S]*?)<\/div>/) || [])[1];
  found.forEach((p) => fail(where + ": template filler \"" + p + "\""));
  if (!source || !source.trim()) fail(where + ": no primary source");
  else if (!/href="https?:/.test(source)) fail(where + ": no source link");
}

COURSES.filter((c) => c.status === "live").forEach((c) => {
  const manifestPath = path.join(ROOT, "courses", c.id, "lessons.js");
  if (!fs.existsSync(manifestPath)) return;
  let lessons = [];
  try {
    const src = fs.readFileSync(manifestPath, "utf8");
    lessons = new Function("window", src + ";return window.TeachLessons || [];")({}) || [];
  } catch (e) {
    return; /* already reported above */
  }

  const pages = [];
  lessons.forEach((l) => {
    if (!l.file) return;
    const filePath = path.join(ROOT, "courses", c.id, l.file);
    if (!fs.existsSync(filePath)) return; /* already reported above */
    const html = fs.readFileSync(filePath, "utf8");
    const where = c.id + "/" + l.file;
    pages.push({ file: l.file, html });

    /* widget mount points */
    checkWidgetMounts(where, html);
    checkFiller(where, html);

    checkInlineScripts(where, html);
    checkTraces(where, html);

    /* quiz */
    const items = readQuiz(html);
    if (!items) {
      fail(where + ": no TeachQuiz.mount(…) call found");
      return;
    }
    if (items.length !== QUIZ_QUESTIONS) {
      fail(where + ": quiz has " + items.length + " question(s), expected " + QUIZ_QUESTIONS);
    }
    items.forEach((it, qi) => {
      const problem = quizProblem(it);
      if (problem) fail(where + ": quiz question " + (qi + 1) + " " + problem);
    });
  });

  const broken = courseProblems(measure(pages));
  if (c.rebuilt) Object.values(broken).forEach((msg) => fail(c.id + ": " + msg));
  else if (Object.keys(broken).length) {
    oldCourses.any++;
    Object.keys(broken).forEach((rule) => oldCourses[rule]++);
  }
});

/* ---------- blog ---------- */

const seenArticles = new Map();
loadData("news.js", "NEWS").forEach((a) => {
  [a.id, a.title, a.content].forEach((v) => {
    if (seenArticles.has(v)) fail(a.id + ": repeats article " + seenArticles.get(v));
    seenArticles.set(v, a.id);
  });
  if (!/href="https:\/\//.test(a.content)) fail(a.id + ": article links no source");
  if (!/\.webp$/.test(a.image) || !fs.existsSync(path.join(ROOT, a.image))) fail(a.id + ": photo is missing: " + a.image);
  if (!a.imageAlt || !a.imageCredit) fail(a.id + ": photo has no description or credit");
});

/* ---------- quiz shuffle keeps the right answer ---------- */

const quizWindow = {};
new Function("window", fs.readFileSync(path.join(ROOT, "assets/js/teach/quiz.js"), "utf8"))(quizWindow);
const seenPositions = new Set();
for (let i = 0; i < 500; i++) {
  const s = quizWindow.TeachQuiz.shuffle({ a: ["w", "x", "right", "z"], c: 2, reasons: ["w!", "x!", "right!", "z!"] });
  if (!s.a.every((opt, n) => s.reasons[n] === opt + "!")) {
    fail("TeachQuiz.shuffle separated a reason from its option");
    break;
  }
  if (s.a[s.c] !== "right" || s.a.slice().sort().join() !== "right,w,x,z") {
    fail("TeachQuiz.shuffle lost track of the correct answer");
    break;
  }
  seenPositions.add(s.c);
}
if (seenPositions.size !== 4) fail("TeachQuiz.shuffle does not use every position");

/* ---------- report ---------- */

const summary = [
  "courses:  " + COURSES.length,
  "paths:    " + PATHS.length,
  "glossary: " + GLOSSARY.length,
  "to do:    " + COURSES.filter((c) => c.draft).length + " courses marked as being rebuilt",
  "          " + oldCourses.any + " courses not rebuilt yet break a quality rule: " +
    oldCourses.longest + " longest answer gives it away, " + oldCourses.labs + " too few labs, " +
    oldCourses.plain + " only plain multiple choice, " + oldCourses.filler + " filler phrases",
  "          " + oldPaths + " paths not rebuilt yet put a course before one it needs, or leave that one out"
].join("\n");

if (problems.length) {
  console.error("Concept Lab data validation FAILED\n");
  console.error(summary + "\n");
  problems.forEach((p) => console.error("  ✗ " + p));
  console.error("\n" + problems.length + " problem(s) found.");
  process.exit(1);
} else {
  console.log("Concept Lab data validation passed\n");
  console.log(summary);
  process.exit(0);
}
