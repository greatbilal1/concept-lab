/* Every address assets/js/urls.js gives must exist.   node tools/urls-test.js */
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const w = {};
for (const f of ["data/courses.js", "data/glossary.js", "data/lessons.js", "assets/js/urls.js"]) new Function("window", read(f))(w);
const U = w.Urls;
const exists = (href) => assert(fs.existsSync(path.join(ROOT, href.split("#")[0])), "no such page: " + href);
const byId = Object.fromEntries(w.COURSES.map((c) => [c.id, c]));

w.COURSES.filter((c) => c.status === "live").forEach((c) => exists(U.course(c)));
for (const [id, lessons] of Object.entries(w.LESSONS)) {
  exists(U.map(id));
  exists(U.reference(id, "glossary"));
  exists(U.reference(id, "cheatsheet"));
  lessons.forEach((l) => exists(U.lesson(id, l[1])));
}
w.GLOSSARY.forEach((g) => {
  const href = U.term(byId[g.course], g.term);
  assert(href.includes("-glossary.html#term-"), "no glossary page for " + g.term);
  exists(href);
});

/* the glossary pages make their anchors with the engine's own copy of the rule */
const engine = read("assets/js/teach/lesson-engine.js").match(/function termSlug\(term\) \{[\s\S]*?\n  \}/)[0];
const engineSlug = new Function(engine + "; return termSlug;")();
w.GLOSSARY.forEach((g) => assert.strictEqual(engineSlug(g.term), U.termSlug(g.term)));

console.log("Addresses: all exist");
