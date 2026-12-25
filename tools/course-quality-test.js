/* Each quality rule must fail on a broken course and pass on a good one.
     node tools/course-quality-test.js */
"use strict";
const assert = require("assert");
const { measure, courseProblems, pathProblems } = require("./course-quality.js");

const LONG = { q: "?", a: ["the longest one", "short", "short"], c: 0 };
const FAIR = { q: "?", a: ["a longer wrong one", "right"], c: 1 };
const TIED = { q: "?", a: ["same size", "size same"], c: 0 };
const OUTPUT = { q: "?", code: ["print(1)"], a: ["the number 1", "1"], c: 1 };
const ORDER = { type: "order", q: "?", a: ["first of all", "then"] };

const lesson = (questions, body) => ({
  file: "0001-x.html",
  html: '<p>' + (body || "") + '</p><script>TeachQuiz.mount("#quiz", ' + JSON.stringify(questions) + ");</script>"
});
const LAB = '<script>TeachWidgets.lab("#lab1", {});</script>';
const GOOD = lesson([FAIR, TIED, OUTPUT, ORDER], LAB);
const broken = (...lessons) => Object.keys(courseProblems(measure(lessons))).join();

assert.strictEqual(broken(GOOD), "");

/* 7 of 20 questions is 35% and allowed, 8 of 20 is not; put-in-order never counts */
const quiz = (long) => lesson([...Array(long).fill(LONG), ...Array(19 - long).fill(FAIR), OUTPUT, ORDER], LAB);
assert.strictEqual(broken(quiz(7)), "");
assert.strictEqual(broken(quiz(8)), "longest");

/* validate.js reports malformed questions; measuring them must not crash */
assert.strictEqual(broken(lesson([{ q: "?" }, { q: "?", a: ["x"], c: 5 }, FAIR, OUTPUT], LAB)), "");

/* half the lessons is enough */
const noLab = lesson([FAIR, OUTPUT]);
assert.strictEqual(broken(GOOD, noLab), "");
assert.strictEqual(broken(GOOD, noLab, noLab), "labs");

/* one lesson with only plain questions fails the course */
assert.strictEqual(broken(GOOD, lesson([FAIR, TIED], LAB)), "plain");
assert.strictEqual(broken(GOOD, lesson([FAIR, ORDER], LAB)), "");

["Test your memory of joins", "Trace how a join works", "Master the art of joins"].forEach((text) =>
  assert.strictEqual(broken(GOOD, lesson([FAIR, OUTPUT], LAB + text)), "filler", text));

/* paths: react needs javascript */
const byId = { react: { prereq: ["javascript"] }, javascript: { prereq: [] } };
const order = (steps, before) => pathProblems({ steps, before }, byId).length;
assert.strictEqual(order(["javascript", "react"]), 0);
assert.strictEqual(order(["react", "javascript"]), 1);
assert.strictEqual(order(["react"]), 1);
assert.strictEqual(order(["react"], ["javascript"]), 0);

console.log("Quality rules: each one fails on a broken example");
