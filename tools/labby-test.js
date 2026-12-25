#!/usr/bin/env node
/* Asks Labby real questions, without an AI model, and checks what he answers.
     node tools/labby-test.js              run the checks
     node tools/labby-test.js "a question" show the answer to one question */
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");

const w = {};
for (const f of ["data/courses.js", "data/glossary.js", "data/lessons.js", "data/passages.js", "assets/js/urls.js", "assets/js/labby-answers.js"]) {
  new Function("window", fs.readFileSync(path.join(ROOT, f), "utf8"))(w);
}
const answer = w.LabbyAnswers.answer;
const show = (a) => [a.kind, "terms: " + a.terms.map((t) => t.title + " [" + t.course + "] " + t.text).join(" / "),
  "passage: " + (a.passage ? (a.passage.lesson ? a.passage.lesson + " > " : "") + a.passage.title + ": " + a.passage.text : "-"),
  "pages: " + a.pages.map((p) => p.title).join(" | "), a.corrected.length ? "corrected: " + a.corrected.join(", ") : ""].join("\n  ");

if (process.argv[2]) {
  let last = null;
  process.argv.slice(2).forEach((q) => { last = answer(q, { previous: last }); console.log(q + "\n  " + show(last)); });
  process.exit(0);
}

/* question, what the whole answer must match, what it must not match */
const CASES = [
  ["What is recursion?", /terms: Recursion \[/],
  ["what's a hash table", /terms: Hash table \[/],
  ["what is RAG", /terms: RAG \[/],
  ["explain big o notation", /terms: Big[- ]O/],
  ["what are closures", /terms: Closure/],
  ["What is an API?", /API/],
  ["where do I learn SQL joins?", /SQL Joins & Query Thinking/],
  ["difference between a stack and a queue", /^compare[\s\S]*Stack \[data-structures\][\s\S]*Queue \[data-structures\][\s\S]*a queue preserves it/],
  ["stack vs heap", /^compare[\s\S]*Stack \[variables-types-memory\][\s\S]*Heap \[variables-types-memory\]/],
  ["queue or stack?", /^compare/],
  ["why is my code slow?", /passage: Why programs are slow/, /Machine code/],
  ["why are programs slow", /passage: Why programs are slow/],
  ["how do I stop a loop running forever", /Infinite loop/],
  ["my loop never ends", /[Ii]nfinite loop|while/i],
  ["what is recurssion", /terms: Recursion \[/],
  ["whats a databse index", /[Ii]ndex/],
  ["how do hash collisions work", /[Cc]ollision/],
  ["how do I prevent sql injection", /[Ii]njection/],
  ["why does 0.1 + 0.2 not equal 0.3", /Numbers that lie|[Ff]loat/],
  ["how does git merge work", /[Mm]erg/],
  ["how do I write a good prompt", /[Pp]rompt/],
  ["why do llms hallucinate", /[Hh]allucinat/],
  ["what is docker", /passage: Docker & Containers/, /terms: Docker Compose/],
  ["why do I need tests", /Why We Test|Testing Fundamentals/, /A\/B/],
  ["GET vs POST", /HTTP methods/, /Post-Filter/],
  ["process vs thread", /[Tt]hread/, /Process ID/],
  ["authentication vs authorization", /^compare/],
  ["supervised vs unsupervised learning", /passage: Supervised, Unsupervised/],
  ["what is CSRF", /CSRF/],
  ["how do computers store text", /Text and characters/],
  ["what is a class", /passage: [^>]*(class|object|init)/i, /JavaScript/],
  ["how can I make my website accessible", /[Aa]ccessib/],
  ["what's the weather today", /^none/],
  ["how to cook pasta", /^none/],
  ["who won the football world cup", /^none/],
  ["asdfgh", /^none/],
];

let failed = 0;
function check(name, a, yes, no) {
  const text = show(a);
  if (yes.test(text) && !(no && no.test(text))) return;
  failed++;
  console.log("FAIL " + name + "\n  " + text);
}
CASES.forEach(([q, yes, no]) => check(q, answer(q, {}), yes, no));

/* Follow-ups use the question before. */
const first = answer("What is recursion?", {});
const more = answer("and why is that?", { previous: first });
check("follow-up: and why is that?", more, /recurs/i);
assert(!first.passage || more.passage.text !== first.passage.text, "a follow-up repeats the same text");
check("follow-up: how is it different from iteration", answer("how is it different from a loop?", { previous: first }), /Recursion \[[\s\S]*Loop|recurs[\s\S]*loop/i);
check("no earlier question", answer("and why is that?", {}), /^none/);

/* Every page Labby links to exists. */
CASES.forEach(([q]) => { const a = answer(q, {}); a.pages.concat(a.terms, a.passage || []).forEach((p) =>
  assert(fs.existsSync(path.join(ROOT, p.href.split("#")[0])), q + ": missing page " + p.href)); });

/* Almost every term and lesson is found when asked for by name. */
const share = (list, ok) => list.filter(ok).length / list.length;
const terms = share(w.GLOSSARY, (g) => answer("What is " + g.term + "?", {}).terms.some((t) => t.title.toLowerCase() === g.term.toLowerCase()));
const lessons = share(Object.keys(w.LESSONS).flatMap((id) => w.LESSONS[id].map((l) => [l[2], "courses/" + id + "/lessons/" + l[1]])),
  ([title, href]) => { const a = answer(title, {}); return a.pages.concat(a.passage || []).some((p) => p.href === href); });
assert(terms > 0.97, "only " + terms + " of the glossary is found by name");
assert(lessons > 0.97, "only " + lessons + " of the lessons are found by title");

/* A term links to its definition on the course glossary page, which must exist. */
const broken = w.GLOSSARY.filter((g) => {
  const hit = answer("What is " + g.term + "?", {}).terms.find((t) => t.title === g.term && t.course === g.course);
  if (!hit) return false;
  const [file, hash] = hit.href.split("#");
  return !/-glossary\.html$/.test(file) || !fs.existsSync(path.join(ROOT, file)) ||
    decodeURIComponent(hash || "") !== "term-" + g.term.toLowerCase().replace(/\s+/g, "-");
});
assert(!broken.length, broken.length + " terms link to the wrong place, for example " + (broken[0] || {}).term);

console.log(failed ? failed + " answers are wrong" : "Labby: all " + (CASES.length + 4) + " answers are right");
process.exit(failed ? 1 : 0);
