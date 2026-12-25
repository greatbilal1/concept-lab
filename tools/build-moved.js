#!/usr/bin/env node
/* Writes a small page at every old address of the courses in data/moved.js. It leads to the new page.
   Run it after changing that file. It replaces the old course's folder. validate.js checks the result. */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
const SITE = "https://greatbilal1.github.io/concept-lab/";

function load(root) {
  const w = {};
  for (const f of ["data/courses.js", "data/lessons.js", "data/moved.js", "assets/js/urls.js"]) {
    new Function("window", fs.readFileSync(path.join(root, f), "utf8"))(w);
  }
  return w;
}

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/* The script keeps the #term of a glossary link. Without scripts, the refresh does the work. */
function page(from, to, title) {
  const href = path.posix.relative(path.posix.dirname(from), to);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>This page has moved — Concept Lab</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${SITE}${to}">
<script>location.replace("${href}" + location.hash);</script>
<noscript><meta http-equiv="refresh" content="0; url=${href}"></noscript>
</head>
<body>
<p>This page has moved to <a href="${href}">${escape(title)}</a>.</p>
</body>
</html>
`;
}

/** { old address: page } for every moved course. Throws when the table is wrong. */
function build(root) {
  const { COURSES, LESSONS, MOVED, Urls } = load(root);
  const pages = {};
  for (const [id, m] of Object.entries(MOVED)) {
    const check = (ok, problem) => { if (!ok) throw new Error("data/moved.js, " + id + ": " + problem); };
    const course = COURSES.find((c) => c.id === m.to);
    check(/^[a-z0-9-]+$/.test(id), "that is not a course id");
    check(!COURSES.some((c) => c.id === id), "it is still in data/courses.js");
    check(m.title, "it has no title");
    check(m.to === "" || (course && LESSONS[m.to]), "there is no course `" + m.to + "` to move to");
    check(Object.keys(m.lessons || {}).length, "it lists no lessons");
    const add = (from, to) => { pages[from] = page(from, course ? to : "courses.html", course ? course.title : "all courses"); };

    add(Urls.map(id), Urls.map(m.to));
    for (const kind of ["glossary", "cheatsheet"]) add(Urls.reference(id, kind), Urls.reference(m.to, kind));
    for (const [file, to] of Object.entries(m.lessons)) {
      check(/^\d{4}-[a-z0-9-]+\.html$/.test(file), "`" + file + "` is not a lesson file");
      check(!to || (course && LESSONS[m.to].some((l) => l[1] === to)), "the new course has no lesson `" + to + "`");
      add(Urls.lesson(id, file), to ? Urls.lesson(m.to, to) : Urls.map(m.to));
    }
  }
  return pages;
}

function write(root) {
  const pages = build(root);
  Object.keys(load(root).MOVED).forEach((id) => fs.rmSync(path.join(root, "courses", id), { recursive: true, force: true }));
  for (const [file, html] of Object.entries(pages)) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), html, "utf8");
  }
  return Object.keys(pages).length;
}

module.exports = { load, build, write };
if (require.main === module) console.log("Wrote " + write(ROOT) + " pages at old addresses");
