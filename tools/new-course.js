#!/usr/bin/env node
/* ============================================================
   Concept Lab — course scaffolder
   ------------------------------------------------------------
   Creates the full directory skeleton for a new course, matching
   the frozen COURSE_CONTRACT.md, and prints the data/courses.js
   object you must paste in to register it.

     node tools/new-course.js <course-id> "<Course title>" [--num <N>] [--icon <tabler-name>]

   Example:
     node tools/new-course.js oop "Object-Oriented Programming" --num 7 --icon box-multiple

   What it creates under courses/<id>/:
     course.html                       hub / lesson map (canonical shell)
     lessons.js                        empty TeachLessons + TeachGlossary
     MISSION.md                        why this course exists
     NOTES.md                          authoring decisions + open questions
     RESOURCES.md                      knowledge / wisdom / gaps
     learning-records/0001-<slug>.md   first authoring record
     lessons/                          (empty, ready for new-lesson.js)
     reference/<id>-glossary.html      renders window.TeachGlossary
     reference/<id>-cheatsheet.html    hand-authored .snippet blocks

   It never overwrites an existing course folder. It does NOT edit
   data/courses.js for you — it prints the object to paste, because
   that file is hand-curated and order-sensitive.
   ============================================================ */

"use strict";

const path = require("path");
const fs = require("fs");

const ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const out = { _: [], num: "", icon: "" };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--num") out.num = argv[++i] || "";
    else if (a === "--icon") out.icon = argv[++i] || "";
    else out._.push(a);
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
const courseId = args._[0];
const title = args._[1];

if (!courseId || !title) {
  console.error('usage: node tools/new-course.js <course-id> "<Course title>" [--num <N>] [--icon <tabler-name>]');
  process.exit(2);
}

if (!/^[a-z0-9-]+$/.test(courseId)) {
  console.error("course-id must be dash-case (a-z, 0-9, -).");
  process.exit(2);
}

const courseDir = path.join(ROOT, "courses", courseId);
if (fs.existsSync(courseDir)) {
  console.error("Refusing to overwrite existing course: courses/" + courseId);
  process.exit(1);
}

function slugify(s) {
  return String(s).toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

const slug = slugify(title);
const num = args.num || "?";

/* ---------- course.html (canonical hub shell) ---------- */

const courseHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} — Lesson Map</title>
<link rel="icon" type="image/svg+xml" href="../../assets/icons/favicon.svg">
<link rel="stylesheet" href="../../assets/css/tokens.css">
<link rel="stylesheet" href="../../assets/css/components.css">
</head>
<body class="lesson-body" data-course="${courseId}">

<div class="readbar"><div class="fill" id="readFill"></div></div>

<div class="hub-wrap">

  <div class="lesson-top">
    <a class="lesson-back" href="../../index.html">← Back to all courses</a>
    <span class="lesson-progress-mini">
      <span class="track"><i id="miniFill"></i></span>
      <span id="miniPct">0%</span>
    </span>
  </div>

  <div class="hub-hero">
    <span class="lesson-kicker">Course · ${title}</span>
    <h1 class="hub-title">One-line promise for this course</h1>
    <p class="hub-lede">
      Two or three sentences describing what the learner will be able to do, and
      the shape of the journey.
    </p>

    <div class="hub-stats">
      <div class="hub-stat"><b id="statDone">0</b> of <b id="statTotal">0</b> complete</div>
      <div class="hub-stat"><b>~10</b> min per lesson</div>
      <div class="hub-stat"><b>0</b> setup required</div>
    </div>
    <div class="hub-bar"><i id="hubFill"></i></div>
    <div class="hub-bar-label" id="hubLabel">Start with Lesson 01 — it is already unlocked.</div>
  </div>

  <div id="lessonList"></div>

  <div class="hub-actions">
    <a class="primary" id="startBtn" href="#">Start Lesson 01 →</a>
    <a href="reference/${courseId}-glossary.html">📖 Glossary</a>
    <a href="reference/${courseId}-cheatsheet.html">⚡ Cheat sheet</a>
    <a href="../../index.html">🧩 All courses</a>
    <button class="reset-link" id="resetBtn" type="button">Reset my progress</button>
  </div>

</div>

<script src="lessons.js"></script>
<script src="../../assets/js/teach/lesson-engine.js"></script>
</body>
</html>
`;

/* ---------- lessons.js (empty manifest + glossary) ---------- */

const lessonsJs = `/* ============================================================
   ${title} — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.

   Add a lesson by appending one entry here and creating the
   matching file in ./lessons/. Nothing else needs to change.
   (Or run: node tools/new-lesson.js ${courseId} "<Lesson title>")

   Fields
     n     1-based lesson number (must be unique, in order)
     id    dash-case slug, matches the filename after the number
     file  path to the lesson, relative to THIS course folder
     title short title shown in nav and the map
     topic the grouping label used by the hub
     anim  legacy scene key (kept for the hub card art)
   ============================================================ */
window.TeachLessons = [
];

/* ============================================================
   ${title} — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections. Each
   entry:
     term   the word or symbol being defined
     def    one-sentence definition (may contain <code> markup)
     lesson the lesson number that teaches it (1-based)
     tags   free-form tags, used by the site-wide glossary filter
   ============================================================ */
window.TeachGlossary = [
];
`;

/* ---------- MISSION.md ---------- */

const missionMd = `# Mission — ${title}

## Why this course exists

One paragraph: the problem this course solves for the learner, and the
transformation it promises.

## What the learner can do at the end

- A concrete capability.
- A second concrete capability.
- A third concrete capability.

## What this course is NOT

- Out of scope item one.
- Out of scope item two.

## Success looks like

How you will know the course worked — the observable behaviour, not a feeling.
`;

/* ---------- NOTES.md ---------- */

const notesMd = `# Notes — ${title}

Authoring decisions and open questions. Append as you go; never rewrite history.

## Decisions

- (date) Decision and the reason for it.

## Open questions

- Question that still needs an answer.

## Known gaps

- Something the course does not yet cover.
`;

/* ---------- RESOURCES.md ---------- */

const resourcesMd = `# Resources — ${title}

## Knowledge (primary sources)

- Title — author — why it is trustworthy. (Used by lesson "Primary source" notes.)

## Wisdom (practitioner insight)

- Source — the judgement it offers that a textbook does not.

## Gaps

- What no source covers well, and how you will fill it.
`;

/* ---------- learning record ---------- */

const recordMd = `# 0001 — ${title} course created

- **Date:** ${new Date().toISOString().slice(0, 10)}
- **Milestone:** course scaffolded from the frozen COURSE_CONTRACT.md.

## What happened

Created the course skeleton with \`tools/new-course.js\`. The manifest and
glossary are empty; lessons will be added with \`tools/new-lesson.js\`.

## What is next

- Write MISSION.md in full.
- Add the first lesson.
- Register the course in \`data/courses.js\` (see the object printed by the
  scaffolder) and set \`status: "live"\` once the first lesson exists.
`;

/* ---------- reference pages ---------- */

const glossaryHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} — Glossary</title>
<link rel="stylesheet" href="../../../assets/css/tokens.css">
<link rel="stylesheet" href="../../../assets/css/components.css">
<style>
  .gloss { border-bottom: 1px solid var(--border); padding: 16px 0; }
  .gloss:last-child { border-bottom: 0; }
  .gloss dt { font-weight: 800; color: var(--accent); font-size: 1.02rem; margin-bottom: 4px; }
  .gloss dd { margin: 0; color: var(--muted); font-size: .94rem; }
  .gloss dd code { background: #0e1730; border: 1px solid var(--border); border-radius: 6px; padding: 1px 6px; font-size: .85em; color: var(--accent); }
  .gloss .see { display: block; margin-top: 6px; font-size: .8rem; color: var(--muted); opacity: .85; }
  .gloss .see a { color: var(--accent2); border-bottom: 0; }
  .ref-toc { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0 8px; }
  .ref-toc a { font-size: .8rem; border: 1px solid var(--border); background: #111a30; padding: 5px 11px; border-radius: 999px; color: var(--muted); text-decoration: none; border-bottom: 1px solid var(--border); }
  .ref-toc a:hover { color: #fff; border-color: #3d5488; }
</style>
</head>
<body class="lesson-body" data-course="${courseId}">

<div class="lesson-wrap">

  <span class="lesson-kicker">Reference · Glossary</span>
  <h1 class="lesson-title">${title} — Glossary</h1>
  <p class="lesson-lede">
    The vocabulary of this course, in one place. Every lesson uses these exact
    terms — if a lesson uses a word, it is defined here.
  </p>

  <!-- filled by assets/js/teach/lesson-engine.js from this course's
       window.TeachGlossary (courses/${courseId}/lessons.js) -->
  <div class="ref-toc" id="courseGlossaryToc"></div>
  <div id="courseGlossary"></div>

  <div class="lesson-foot">
    <div class="links">
      <a href="${courseId}-cheatsheet.html">⚡ Cheat sheet</a>
      <a href="../course.html">← Course map</a>
    </div>
  </div>

</div>

<script src="../../../assets/js/icons.js"></script>
<script src="../lessons.js"></script>
<script src="../../../assets/js/teach/lesson-engine.js"></script>
<script>
  TeachLesson.init({ course: "${courseId}", lessons: window.TeachLessons || [] });
  TeachLesson.renderCourseGlossary();
</script>
</body>
</html>
`;

const cheatsheetHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} — Cheat Sheet</title>
<link rel="stylesheet" href="../../../assets/css/tokens.css">
<link rel="stylesheet" href="../../../assets/css/components.css">
<style>
  .ref-toc { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0 8px; }
  .ref-toc a { font-size: .8rem; border: 1px solid var(--border); background: #111a30; padding: 5px 11px; border-radius: 999px; color: var(--muted); text-decoration: none; border-bottom: 1px solid var(--border); }
  .ref-toc a:hover { color: #fff; border-color: #3d5488; }
  .lesson-wrap h2 { scroll-margin-top: 20px; }
  .snippet { margin: 14px 0 22px; }
  .snippet .lbl { font-size: .72rem; font-weight: 800; letter-spacing: .7px; text-transform: uppercase; color: var(--accent2); margin-bottom: 6px; }
  .see { font-size: .82rem; color: var(--muted); margin: -6px 0 12px; }
  .see a { color: var(--accent2); border-bottom: 0; }
  .see a:hover { color: #fff; }
  .snippet pre { padding-top: 34px; }
  @media print { .snippet pre { padding-top: 18px; } }
</style>
</head>
<body class="lesson-body" data-course="${courseId}">

<div class="lesson-wrap">

  <span class="lesson-kicker">Reference · Cheat sheet</span>
  <h1 class="lesson-title">${title} — Cheat Sheet</h1>
  <p class="lesson-lede">
    The whole course on one page. Every snippet links back to the lesson that
    teaches it.
  </p>

  <div class="ref-toc">
    <a href="#section-one">Section one</a>
  </div>

  <h2 id="section-one"><span class="n">1</span>Section one</h2>

  <div class="snippet">
    <div class="lbl">Label</div>
    <pre><code>code or summary here</code></pre>
  </div>
  <p class="see">See <a href="../lessons/0001-slug.html">Lesson 01 — Title</a>.</p>

  <div class="lesson-foot">
    <div class="links">
      <a href="${courseId}-glossary.html">📖 Glossary</a>
      <a href="../course.html">← Course map</a>
    </div>
  </div>

</div>

<script src="../../../assets/js/icons.js"></script>
<script src="../lessons.js"></script>
<script src="../../../assets/js/teach/lesson-engine.js"></script>
<script>
  TeachLesson.init({ course: "${courseId}", lessons: window.TeachLessons || [] });
</script>
<script src="../../../assets/js/nav.js"></script>
</body>
</html>
`;

/* ---------- write everything ---------- */

fs.mkdirSync(path.join(courseDir, "lessons"), { recursive: true });
fs.mkdirSync(path.join(courseDir, "reference"), { recursive: true });
fs.mkdirSync(path.join(courseDir, "learning-records"), { recursive: true });

const files = {
  "course.html": courseHtml,
  "lessons.js": lessonsJs,
  "MISSION.md": missionMd,
  "NOTES.md": notesMd,
  "RESOURCES.md": resourcesMd,
  ["learning-records/0001-" + slug + ".md"]: recordMd,
  ["reference/" + courseId + "-glossary.html"]: glossaryHtml,
  ["reference/" + courseId + "-cheatsheet.html"]: cheatsheetHtml
};

for (const [rel, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(courseDir, rel), content, "utf8");
}

console.log("Created courses/" + courseId + "/ with:");
Object.keys(files).forEach((f) => console.log("  " + f));
console.log("  lessons/            (empty — add lessons with tools/new-lesson.js)");
console.log("");
console.log("Now register the course in data/courses.js. Paste this object into");
console.log("window.COURSES (keep `num` unique and contiguous):");
console.log("");
console.log("  {");
console.log("    num: " + num + ", id: \"" + courseId + "\", title: \"" + title + "\", icon: \"" + args.icon + "\",");
console.log("    tag: \"CATEGORY\", category: \"category\", level: \"beginner\", tier: 1,");
console.log("    desc: \"One-sentence summary of the course.\",");
console.log("    chips: [\"chip one\", \"chip two\", \"chip three\"], stageArt: \"code\",");
console.log("    status: \"in-progress\", tags: [\"tag\"],");
console.log("    prereq: [], related: [], paths: []");
console.log("  }");
console.log("");
console.log("When the first lesson exists, set status to \"live\" and add:");
console.log("    meta: \"N lessons · interactive quizzes · ...\",");
console.log("    concepts: [\"concept-id\", ...],");
console.log("    href: \"courses/" + courseId + "/course.html\",");
console.log("    lessons: { href: \"courses/" + courseId + "/course.html\", label: \"Guided lessons\" },");
console.log("    glossary: \"courses/" + courseId + "/reference/" + courseId + "-glossary.html\",");
console.log("    sections: [{ id: \"...\", title: \"...\", anim: \"...\" }]");
console.log("");
console.log("Then run `node tools/validate.js`.");
