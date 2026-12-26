# Rebuilding a course

Read [LESSON_STANDARD.md](LESSON_STANDARD.md) first. You write content files; the script writes the pages.

## The six steps

1. **Outline eight lessons and one running example for the whole course.** Every lesson adds to
   the same thing, and its failures show when the learner runs it. CSS uses one recipe page that
   starts unstyled and ends responsive.
2. **Write one lesson and score it** against the standard. Fix the approach before you write more.
3. **Write the other seven, running every code sample.** Find a source you have actually opened for
   each claim. Drop numbers and "always" rules with no source.
4. **Write quiz options from mistakes people really make.** See
   [QUIZ_TEMPLATE.md](QUIZ_TEMPLATE.md#writing-good-options).
5. **Give it to a second reader who did not write it.** They check the facts and try every lab, with
   the [checklist](LESSON_STANDARD.md#the-second-readers-checklist).
6. **Merge one course per pull request,** with the second reader's scores in the description.

## What each lesson needs

- **500-800 words** and one primary source.
- **Something the learner changes.** Ask for a prediction, then let them change the example and see
  what happens. Reading a trace is not enough by itself.
- **Practice.** At least half the lessons need a lab; `validate.js` checks this. Where there is
  no code to write, use a judgement lab: find the false claim in an AI answer, grade five outputs,
  pick the safer permission, repair a vague spec. Give each one an answer you can defend, and say why.
  The judgement lab is not built yet (LAB-221). Until then, ask it as a `predict`.
- **Four quiz questions** with a specific `why`. At least one is not plain multiple choice, and the
  right answer is the longest option in at most one.
- **A date on anything that goes stale:** prices, limits, versions, model names, laws, browser
  support. Write "(checked 24 December 2026)" next to the claim, with the link you checked. Better
  still, teach the part that does not change.

Keep the lesson files' names, numbers and titles: links and saved progress depend on them.

## When courses merge or retire

1. Give the merged course **an id that no old course had**. Progress is saved by course id, so with
   an old id, finished old lessons would count as finished new ones.
2. Build the new course, then take the old ones out of `data/courses.js`, the paths, the glossary
   and the `prereq` and `related` lists. Run `node tools/build-lesson-index.js`.
3. Add each old course to `data/moved.js`: its title, the new course, and which new lesson replaces
   each old one. The file explains the format.
4. Run `node tools/build-moved.js`. It **replaces the old course's folder** with small pages that
   lead to the new ones.
5. Run `node tools/build-sitemap.js`, then `node tools/validate.js`.

Learners then see the old course under "Done before the rebuild" on My progress. It never counts for
the new course.

## Running the tools

1. Write one content file per lesson, outside the repo, and run `node tools/write-lesson.js <file>`.
2. Rewrite `courses/<course>/reference/*.html` (cheat sheet), the `TeachGlossary` definitions in
   `lessons.js`, and `NOTES.md`/`RESOURCES.md`.
3. Run `node tools/write-lesson.js --finish <course>`, and set `rebuilt: true` on the course in
   `data/courses.js`. From then on `validate.js` enforces the quality rules.
4. Run `node tools/validate.js`, `node tools/verify-pages.js --course <course>` and
   `node tools/browser-test.js courses/<course>/...`.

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
      { sql: `SELECT name FROM products;` },   // runs on the sample shop; its result is pasted below. error: true if it must fail, hide: true after a `predict`
      { code: `# Needs: pip install x\n`, lang: "python" },                         // shown, never run
      { widget: "trace", label: "Follow it", code: `total = 0\nfor x in [1, 2]:\n    total += x\n`, watch: ["x", "total"] }, // for SQL, give `steps` yourself
      { widget: "predict", q: "...", a: ["..", "..", ".."], c: 1, why: "..." },
      { widget: "fill", label: "...", lines: ["Text <0>"], blanks: [{ a: ["answer"], why: "..." }] },
      { widget: "diagram", boxes: [{ title: "1. Load", lines: ["short", "short"] }] },  // 3-4 boxes, ~20 chars a line
      { widget: "cards", cards: [{ title: "...", body: "..." }] },
      { widget: "lab", label: "Run it, then fix it", task: "...", starter: `...`, solution: `...`,
        tests: [{ code: `assert f(1) == 2`, message: "What should be true" }], hints: ["...", "..."] }, // or { test: 0, text: "..." }: shown first when that check fails
    ] },
  ],
  quiz: [{ q: "...", a: ["..", "..", "..", ".."], c: 2, why: "Why right, and why the tempting one is wrong" }], // 4, see QUIZ_TEMPLATE.md
  next: ["Something to try", `Go on to <a href="0006-name.html">Lesson 06</a>.`],
  source: `<a href="https://...">Title</a> (author, year), what it supports.`,
  ask: ["a question a learner might ask", "another"],
};
```

Template literals: write `\n` inside Python strings as `\\n`.

Code samples use only the Python standard library. Check anything that needs a package against its
official docs and label it with `# Needs:`.

Labs run in the browser, which cannot start threads or processes: no `threading`, `multiprocessing` or `subprocess` in a lab. Force an overlap with `yield` instead. The local lab check does not catch this; `tools/browser-test.js` does.

For HTML, CSS and JavaScript use a web lab: `web: true`, with `starter` and `solution` as `{ html, css, js }`. Leave out the boxes the lab does not need. Each test is a JavaScript expression that must be true, for example `{ code: "near(box('.card').width, 200)", message: "The card is 200px wide" }`. `assets/js/teach/web-runner.js` lists what tests can use. The preview is about 340px wide on a laptop and 290px on a phone, so compare elements with each other, not with the window. For media queries add `widths: [320, 900]`: the learner can then drag the preview between those widths, and a test with `at: 900` runs in a window that wide. Leave out `tests` for an example to play with. Things that must sit side by side have to fit in 260px: on a phone the preview is about 284px, Windows and Linux take 15px of it for a scrollbar, and their letters can be wider. Try the lab with the usual wrong answers too, not only with your solution. Check the lab with `node tools/browser-test.js courses/<id>/lessons/<file>.html`.

Glossary terms must be words the lessons use: the first use in each lesson links to the definition. If a lesson words it differently, add `as: ["that word"]` to the term. After changing terms, run `node tools/build-glossary.js`.
