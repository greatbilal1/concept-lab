# Rewriting a draft course

Read [LESSON_STANDARD.md](LESSON_STANDARD.md) first. You write content files; the script writes the pages.

## Method

1. Pick one small example for the whole course, whose failures show when the code runs.
2. Find a source you have actually opened for each claim. Drop numbers and "always" rules with no source.
3. Write one content file per lesson, outside the repo, and run `node tools/write-lesson.js <file>`.
4. Rewrite `courses/<course>/reference/*.html` (cheat sheet), the `TeachGlossary` definitions in
   `lessons.js`, and `NOTES.md`/`RESOURCES.md`.
5. Run `node tools/write-lesson.js --finish <course>`, then `node tools/validate.js`,
   `node tools/verify-pages.js --course <course>` and `node tools/browser-test.js courses/<course>/...`.

Keep the lesson files' names, numbers and titles. Each lesson: 500-800 words, one predict or fill
exercise, a trace or diagram, 4 quiz questions with a specific `why`, one primary source.
Give 3-4 lessons of the course a lab.

## Content file

```js
module.exports = {
  course: "rag", n: 5, minutes: 14,
  lede: "A short concrete problem (HTML allowed).",
  win: "What the reader can do afterwards", mission: "Why it matters", summary: "Restate the win",
  sections: [
    { title: "Score, sort, keep the best", body: [
      "<p>Raw HTML prose.</p>",
      { py: `print("run by the script; its output is pasted below")\n` },          // files: {"a.py": "..."}
      { code: `# Needs: pip install x\n`, lang: "python" },                         // shown, never run
      { widget: "trace", label: "Follow it", code: `total = 0\nfor x in [1, 2]:\n    total += x\n`, watch: ["x", "total"] },
      { widget: "predict", q: "...", a: ["..", "..", ".."], c: 1, why: "..." },
      { widget: "fill", label: "...", lines: ["Text <0>"], blanks: [{ a: ["answer"], why: "..." }] },
      { widget: "diagram", boxes: [{ title: "1. Load", lines: ["short", "short"] }] },  // 3-4 boxes, ~20 chars a line
      { widget: "cards", cards: [{ title: "...", body: "..." }] },
      { widget: "lab", label: "Run it, then fix it", task: "...", starter: `...`, solution: `...`,
        tests: [{ code: `assert f(1) == 2`, message: "What should be true" }], hints: ["...", "..."] },
    ] },
  ],
  quiz: [{ q: "...", a: ["..", "..", "..", ".."], c: 2, why: "Why right, and why the tempting one is wrong" }],
  next: ["Something to try", `Go on to <a href="0006-name.html">Lesson 06</a>.`],
  source: `<a href="https://...">Title</a> (author, year), what it supports.`,
  ask: ["a question a learner might ask", "another"],
};
```

Template literals: write `\n` inside Python strings as `\\n`.

Code samples use only the Python standard library. Check anything that needs a package against its
official docs and label it with `# Needs:`.

Labs run in the browser, which cannot start threads or processes: no `threading`, `multiprocessing` or `subprocess` in a lab. Force an overlap with `yield` instead. The local lab check does not catch this; `tools/browser-test.js` does.

For HTML, CSS and JavaScript use a web lab: `web: true`, with `starter` and `solution` as `{ html, css, js }`. Leave out the boxes the lab does not need. Each test is a JavaScript expression that must be true, for example `{ code: "near(box('.card').width, 200)", message: "The card is 200px wide" }`. `assets/js/teach/web-runner.js` lists what tests can use. The preview is about 340px wide on a laptop and 290px on a phone, so compare elements with each other, not with the window. Check the lab with `node tools/browser-test.js courses/<id>/lessons/<file>.html`.

Glossary terms must be words the lessons use: the first use in each lesson links to the definition. If a lesson words it differently, add `as: ["that word"]` to the term. After changing terms, run `node tools/build-glossary.js`.
