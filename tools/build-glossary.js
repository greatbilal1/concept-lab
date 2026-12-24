#!/usr/bin/env node
/* Builds data/glossary.js from each course's TeachGlossary (the source of truth).
   section/concept of an existing entry are kept. validate.js fails when the file is stale.
     node tools/build-glossary.js */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const load = (f, name) => { const w = {}; new Function("window", read(f))(w); return w[name] || []; };

/* Course lists are HTML; the site glossary is plain text. */
const ENTITIES = { lt: "<", gt: ">", amp: "&", quot: '"', "#39": "'", nbsp: " ", hellip: "…", mdash: "—", rarr: "→", times: "×" };
const plain = (s) => String(s).replace(/<\/?[a-zA-Z][^>]*>/g, "")
  .replace(/&(lt|gt|amp|quot|#39|nbsp|hellip|mdash|rarr|times);/g, (_, e) => ENTITIES[e]).trim();

function build() {
  const old = load("data/glossary.js", "GLOSSARY");
  const key = (course, term) => course + "\n" + term.toLowerCase();
  const known = new Map(old.map((e) => [key(e.course, e.term), e]));
  const out = [];
  for (const c of load("data/courses.js", "COURSES")) {
    const file = `courses/${c.id}/lessons.js`;
    if (!fs.existsSync(path.join(ROOT, file))) continue;
    const seen = new Set();
    for (const group of load(file, "TeachGlossary")) {
      const sibling = (group.terms || []).map((t) => known.get(key(c.id, plain(t.term)))).find(Boolean);
      for (const t of group.terms || []) {
        const term = plain(t.term);
        if (seen.has(term.toLowerCase())) continue;
        seen.add(term.toLowerCase());
        const was = known.get(key(c.id, term));
        const section = (was || sibling || {}).section || ((c.sections || [])[0] || {}).id || group.id;
        const entry = { term, def: plain(t.def), course: c.id, section, tags: t.tags || [] };
        if (was && was.concept) entry.concept = was.concept;
        out.push(entry);
      }
    }
  }
  const source = read("data/glossary.js");
  return source.slice(0, source.indexOf("window.GLOSSARY")) + "window.GLOSSARY = " + JSON.stringify(out, null, 2) + ";\n";
}

module.exports = { build };
if (require.main === module) {
  fs.writeFileSync(path.join(ROOT, "data/glossary.js"), build());
  console.log("data/glossary.js written");
}
