# Concept Lab — tools

Dev-only scripts. None of them ship to the browser; they exist so that a course
author never has to hand-derive structure, hand-count words, or
hand-audit pages.

Run everything from the repo root.

---

## The one rule that matters

**The contracts are the only style source.**

`LESSON_CONTRACT.md` and `COURSE_CONTRACT.md` are the single source of truth for
structure, style, and the widget API.

- Do **not** re-derive conventions by reading old courses.
- Do **not** compare several courses to "see how they do it".
- Read the contracts, then read **exactly one** canonical course
  (`courses/how-computers-work/`) only if you need to copy a concrete pattern.
- When extending a course, that course is its own style reference.

If a contract and an old course disagree, **the contract wins**. Old courses are
not evidence; they are history.

The scaffolders below encode the contracts, so the fastest way to obey the rule
is to let them generate the skeleton and then fill in content.

---

## Scaffolders

### `new-course.js` — create a whole course skeleton

```bash
node tools/new-course.js <course-id> "<Course title>" [--num <N>] [--icon <tabler-name>]
```

Creates `courses/<id>/` with the full COURSE_CONTRACT.md layout:

```
course.html                       hub / lesson map (canonical shell)
lessons.js                        empty TeachLessons + TeachGlossary
MISSION.md  NOTES.md  RESOURCES.md
learning-records/0001-<slug>.md
lessons/                          (empty — fill with new-lesson.js)
reference/<id>-glossary.html      renders window.TeachGlossary
reference/<id>-cheatsheet.html    hand-authored .snippet blocks
```

It never overwrites an existing course folder. It does **not** edit
`data/courses.js` — it prints the exact object to paste, because that file is
hand-curated and order-sensitive. Register the course, then run the validator.

### `new-lesson.js` — add one lesson

```bash
node tools/new-lesson.js <course-id> "<Lesson title>" [--topic "<Topic>"] [--anim <Key>]
```

Reads `courses/<id>/lessons.js` to find the next lesson number, writes
`courses/<id>/lessons/NNNN-<slug>.html` from the canonical skeleton, and appends
the matching manifest entry. The skeleton already has:

- correct depth-3 asset paths (`../../../assets/…`)
- the required sections and widget mount points
  (`#predict1`, `#diagram1`, `#trace1`, `#fill1`, `#quiz`)
- a 4-question quiz with four placeholder options each
- the frozen script order

It never overwrites an existing file. Fill in the content, then validate.

---

## Validator

### `validate.js` — the gate

```bash
node tools/validate.js
```

Must exit `0`. It checks course metadata, stage-art variants, prereq/related/path
resolution, glossary section references, live-course manifests, lesson file
existence, and — for every live course's lesson HTML — that:

- each quiz has exactly **4** questions
- each quiz question has at least one option
- every `TeachWidgets.x("#id")` call has a matching `<div id="id">`

Quiz-count findings are warnings (`✗`) that do **not** force a non-zero exit,
but they should be driven to zero. Run this after every change.

### `course-quality.js` — the scorecard and quality rules

```bash
node tools/course-quality.js        # words, labs, explainers and quizzes per course
node tools/course-quality-test.js   # shows each rule failing on a broken example
```

Set `rebuilt: true` on a course in `data/courses.js` when its rewrite is done.
`validate.js` then fails if:

- the right answer is the longest option in more than 35% of the questions
- fewer than half the lessons have a lab
- a lesson's quiz has only plain multiple choice
- a filler phrase such as "Test your memory" is left

A path marked `rebuilt: true` in `data/paths.js` fails if a course comes before
one it needs, unless that one is in the path's `before` list. Everything not
rebuilt yet is only counted under "to do".

### `browser-test.js` — the browser tests

```bash
node tools/browser-test.js [page.html ...]
```

Opens every page (or only the ones named) in headless Chrome and fails on any
script error, missing file or partly hidden code sample. Also tries a quiz, lesson
completion, search and a lab. Takes under a minute. Runs in CI.

### `verify-pages.js` — the page audit

```bash
node tools/verify-pages.js [--course <id>] [--quiet]
```

Where `validate.js` checks **data** (courses.js, glossary, manifests) and quiz
correctness, this checks the **HTML pages** themselves. For every live course it
audits the hub, every lesson, and every reference page for:

- `<!DOCTYPE html>`, `<html lang>`, charset, viewport, a `<title>`
- asset paths that actually resolve on disk
- no nested `<a>` inside `<a>`
- no leftover scaffold placeholders
- lesson pages: the `data-course` / `data-lesson` / `data-lesson-id` contract,
  required elements (`#readFill`, `#readPct`, `#miniFill`, `#miniPct`,
  `#lessonNav`, `#courseMap`), `.lesson-back` → `../course.html`, the frozen
  script order, and a `TeachQuiz.mount("#quiz")` + `<div id="quiz">`
- hub pages: `#lessonList`, `#statDone`, `#statTotal`, `#hubFill`, `#startBtn`,
  links to the course glossary + cheatsheet, no styles or script of its own,
  and a lesson time that matches the lessons
- reference pages: `data-course`, a link back to `../course.html`, and (for
  glossaries) the manifest + engine scripts

Exit `0` = every page passed. Exit `1` = at least one problem. Run it alongside
`validate.js` before considering a course done.

---

### `labby-test.js` — check Labby's answers

```bash
node tools/labby-test.js
node tools/labby-test.js "what is recursion"
```

Asks Labby real questions without an AI model and checks the answers. With a
question, it prints that answer instead. Add a line to `CASES` for any question
he gets wrong.

---

## Asset builders

### `build-moved.js` — pages at the old addresses of merged courses

```bash
node tools/build-moved.js
```

Run it after changing `data/moved.js`. See "When courses merge or retire" in `REWRITE_GUIDE.md`.

### `build-passages.js` — the lesson text Labby answers from

```bash
node tools/build-passages.js
```

Writes `data/passages.js`: how each lesson section starts, and its key idea.
Re-run it after changing a lesson; `validate.js` fails when it is out of date.

### `build-icons-js.js` — embed the SVG sprites

```bash
node tools/build-icons-js.js
```

Embeds `assets/icons/sprite.svg` and `assets/icons/tabler-sprite.svg` directly
into `assets/js/icons.js`. This is what lets the site run from `file://` with no
server: external `<use href="file.svg#id">` references and `XMLHttpRequest` are
both blocked by the browser's same-origin policy on `file://`, so the sprite
markup is inlined into the document instead. Re-run this whenever either sprite
changes.

### `build-tabler-sprite.js` — regenerate the Tabler sprite

```bash
node tools/build-tabler-sprite.js
```

Reads the vendored Tabler outline SVGs in `assets/icons/tabler/` and writes
`assets/icons/tabler-sprite.svg`. Run this first, then `build-icons-js.js`, when
adding or updating Tabler icons.

---

## Lesson standard and quiz template

To rebuild a course, follow [`REWRITE_GUIDE.md`](./REWRITE_GUIDE.md).
See [`LESSON_STANDARD.md`](./LESSON_STANDARD.md) for what makes a lesson good
enough to publish, and [`QUIZ_TEMPLATE.md`](./QUIZ_TEMPLATE.md) for a copy-paste quiz snippet and
the full pre-commit checklist. Explainer animations follow [`EXPLAINER_STANDARD.md`](./EXPLAINER_STANDARD.md).

---

## Typical authoring loop

```bash
node tools/new-lesson.js <course-id> "<Lesson title>"   # scaffold
# … fill in the content …
node tools/validate.js                                  # data + quiz gate
node tools/verify-pages.js                              # page structure gate
```

Do not commit or push unless explicitly asked.
