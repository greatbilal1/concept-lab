#!/usr/bin/env node
/* ============================================================
   Concept Lab — course quality
   ------------------------------------------------------------
   Measures every course the same way, and says which quality
   rules a course or path breaks. validate.js enforces the rules
   on courses and paths marked `rebuilt: true`.

     node tools/course-quality.js     print the scorecard
   ============================================================ */

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");

const MAX_LONGEST = 0.35;   /* of the questions; guessing gives 25% */
const MIN_LABS = 0.5;       /* of the lessons */
const LABS = ["lab"];       /* TeachWidgets that count as practice; add new lab types here */
const FILLER = ["Test your memory", "Trace how", "Master the"];

/* The questions a lesson passes to TeachQuiz.mount, or null: run the page's
   own call with a stand-in that keeps the list. */
function readQuiz(html) {
  const start = html.search(/TeachQuiz\.mount\s*\(/);
  if (start < 0) return null;
  let items = null;
  const code = html.slice(start, html.indexOf("</script>", start));
  try { vm.runInNewContext(code, { TeachQuiz: { mount: (_, list) => { items = list; } } }); }
  catch (e) { /* later code needs a browser; validate.js reports syntax errors */ }
  return items;
}

function countWords(html) {
  return html.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, "").replace(/<div class="course-map[\s\S]*/, "")
    .replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
}

/* `lessons` is a list of { file, html }. */
function measure(lessons) {
  const m = { lessons: lessons.length, words: 0, labs: 0, explainers: 0, choices: 0, longest: 0, plain: [], filler: [] };
  const isLab = new RegExp("TeachWidgets\\.(" + LABS.join("|") + ")\\s*\\(");
  lessons.forEach(({ file, html }) => {
    const quiz = readQuiz(html) || [];
    m.words += countWords(html);
    if (isLab.test(html)) m.labs++;
    if (/data-anim|TeachWidgets\.explore\(/.test(html)) m.explainers++;
    if (!quiz.some((q) => q.type || q.code)) m.plain.push(file);
    FILLER.filter((p) => html.includes(p)).forEach((p) => m.filler.push(file + ' says "' + p + '"'));
    /* find-the-bug and put-in-order have no answer that length could give away */
    quiz.filter((q) => !q.type && q.a && q.a[q.c]).forEach((q) => {
      m.choices++;
      if (q.a.every((opt, i) => i === q.c || String(opt).length < q.a[q.c].length)) m.longest++;
    });
  });
  return m;
}

const percent = (part, whole) => Math.round(100 * part / (whole || 1)) + "%";

/* The rules a measured course breaks: { rule: message }. */
function courseProblems(m) {
  const broken = {};
  if (m.longest > MAX_LONGEST * m.choices) {
    broken.longest = "the longest answer is the right one in " + m.longest + " of " + m.choices +
      " questions (" + percent(m.longest, m.choices) + ", at most " + percent(MAX_LONGEST, 1) + ")";
  }
  if (m.labs < MIN_LABS * m.lessons) broken.labs = "only " + m.labs + " of " + m.lessons + " lessons have a lab";
  if (m.plain.length) broken.plain = "only plain multiple choice in the quiz of " + m.plain.join(", ");
  if (m.filler.length) broken.filler = "filler: " + m.filler.join(", ");
  return broken;
}

/* Courses a path puts before one they need, or whose needs it never mentions. */
function pathProblems(p, byId) {
  const out = [];
  p.steps.forEach((id, i) => ((byId[id] || {}).prereq || []).forEach((need) => {
    if ((p.before || []).includes(need) || p.steps.slice(0, i).includes(need)) return;
    out.push(id + " needs " + need + ", which " + (p.steps.includes(need) ? "comes later" : "is not in the path") +
      "; move it, or list it in `before`");
  }));
  return out;
}

module.exports = { readQuiz, measure, courseProblems, pathProblems };

/* ---------- scorecard ---------- */

function scorecard() {
  const w = {};
  ["courses", "lessons"].forEach((f) => new Function("window", fs.readFileSync(path.join(ROOT, "data", f + ".js"), "utf8"))(w));
  const row = (name, m) => console.log(name.padEnd(36) + [m.lessons, Math.round(m.words / m.lessons), m.labs, m.explainers,
    percent(m.longest, m.choices), m.lessons - m.plain.length, m.filler.length].map((v) => String(v).padStart(9)).join(""));

  console.log("Labs, explainers, mixed (more than plain multiple choice): lessons that have one.");
  console.log("Longest: questions where the right answer is the longest. Filler: generator phrases found.\n");
  console.log("Course".padEnd(36) + ["Lessons", "Words", "Labs", "Explain", "Longest", "Mixed", "Filler"].map((h) => h.padStart(9)).join(""));
  const all = [];
  w.COURSES.filter((c) => w.LESSONS[c.id]).map((c) => {
    const lessons = w.LESSONS[c.id].map(([, file]) => ({
      file, html: fs.readFileSync(path.join(ROOT, "courses", c.id, "lessons", file), "utf8")
    }));
    all.push(...lessons);
    return [c.id, measure(lessons)];
  }).sort((a, b) => a[1].longest / a[1].choices - b[1].longest / b[1].choices).forEach(([id, m]) => row(id, m));
  row("\nAll".padEnd(37), measure(all));
}

if (require.main === module) scorecard();
