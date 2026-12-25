# Quiz template & author checklist

Every lesson quiz must have **exactly 4 questions**, normally with **four options** each. At least
one is [another type](#other-question-types): find the bug, predict the output or put in order.

---

## The template

Copy this into a lesson's inline `<script>`, then replace the content.

```js
TeachQuiz.mount("#quiz", [
  {
    q: "First question?",
    a: ["Option one here", "Option two here", "Option three here", "Option four here"],
    c: 0,
    why: "Why the correct option is correct, and why the others are not."
  },
  {
    q: "Second question?",
    a: ["Option one here", "Option two here", "Option three here", "Option four here"],
    c: 1,
    why: "Why the correct option is correct, and why the others are not."
  },
  {
    q: "Third question?",
    a: ["Option one here", "Option two here", "Option three here", "Option four here"],
    c: 2,
    why: "Why the correct option is correct, and why the others are not."
  },
  {
    q: "What does this code print?",
    code: ["print(1 + 1)"],
    a: ["11", "1 + 1", "an error", "2"],
    c: 3,
    why: "Why the correct option is correct, and why the others are not."
  }
]);
```

The mount point must exist in the body:

```html
<div id="quiz"></div>
```

`c` is the 0-based index of the correct option. `why` is shown after answering.

---

## Reasons for wrong options

Optional. `reasons` has one entry per option, in the same order as `a`; leave the
right one empty. A learner who picks a wrong option sees its reason, then `why`.

```js
{
  q: "What should a search return when nothing matches?",
  a: ["The number 0", "A special value such as -1", "The last position it checked"],
  c: 1,
  reasons: [
    "0 is a real position: it means the target was found in the first place.",
    "",
    "That is a real position too, so the caller would think the target was found there."
  ],
  why: "The answer has to be something the search never returns for a real match."
}
```

Say what mistake leads to that option. "This is wrong" is not a reason.

---

## Other question types

They count as one question each, so a quiz still has 4.

**Predict the output:** a normal question with `code`, a list of lines.

```js
{
  q: "What does this code print?",
  code: ["for i in range(3):", "    print(i, end=\" \")"],
  a: ["1 2 3", "0 1 2", "0 1 2 3"],
  c: 1,
  why: "range(3) starts at 0 and stops before 3."
}
```

**Find the bug:** `a` is the code, one line per entry, and `c` is the faulty line.
The lines are not shuffled. Say in `q` what the code should do and what it does
instead, and make sure only one line can be blamed. `reasons` works here too.

```js
{
  type: "bug",
  q: "total([1, 2]) should return 3, but this code returns 1. Which line has the bug?",
  a: ["def total(items):", "    t = 0", "    for x in items:", "        t = t + x", "        return t"],
  c: 4,
  why: "return is inside the loop, so it ends after the first item."
}
```

**Put in order:** `a` is the steps in the right order; the page shuffles them.
There is no `c`. All steps must be in the right place to score. Every step must be
different, and only one order may be right.

```js
{
  type: "order",
  q: "Put the steps of a merge sort in order.",
  a: ["Split the list in half", "Sort each half", "Merge the two halves"],
  why: "The halves can only be merged once they are sorted."
}
```

---

## Writing good options

Every wrong option is a mistake someone really makes. If you cannot name the mistake, replace the
option. Good places to look:

- **What a similar idea does.** The other values of the same property, the neighbouring function.
- **What went wrong when you wrote the lab.** You just made the mistakes a learner will make.
- **What people ask.** Open the forum questions and the "common mistakes" part of the docs.

Before, from the old Flexbox lesson. The right answer is by far the longest, and nobody believes the
last two:

```js
{
  q: "What does 'justify-content: space-between' do in a flex container?",
  a: ["Places the first item at the start edge, the last item at the end edge, and distributes remaining space evenly between items",
      "Centers all items tightly in the middle of the container",
      "Adds a 20-pixel border between every item",
      "Hides all items except the first and last"],
  c: 0
}
```

After. Each wrong option is what another value of `justify-content` does:

```js
{
  q: "A flex row is 300px wide and holds two 100px buttons. With justify-content: space-between, where does the spare 100px go?",
  a: ["Between the two buttons", "Half before the first, half after the last", "Into three equal gaps", "After the second button"],
  c: 0,
  reasons: ["", "That is center.", "That is space-evenly.", "That is flex-start, which is how a row starts out."],
  why: "space-between puts the first item at the start and the last at the end, so all the space left over is between them."
}
```

Also:

- **Do not let length give it away.** The right answer is the longest option in at most one question.
- **Keep the options similar in shape,** such as `"<subject> <verb> <object>"`.
- **Vary the correct answer's position** across the four questions.

---

## Pre-commit checklist

Run through this before considering a lesson or course done.

**Quiz**
- [ ] Exactly 4 questions.
- [ ] Each question has four options (find the bug and put in order can differ).
- [ ] At least one question is not plain multiple choice.
- [ ] The right answer is the longest option in at most one question.
- [ ] Every wrong option is a mistake you can name.
- [ ] `c` points at the genuinely correct option.
- [ ] Code in a question has been run, and does what the question says.
- [ ] Every question has a `why`.
- [ ] `<div id="quiz"></div>` exists in the body.

**Lesson page**
- [ ] `<body class="lesson-body" data-course data-lesson data-lesson-id>` — all
      three attributes present and matching the folder / filename.
- [ ] Asset paths use `../../../assets/…` (depth 3).
- [ ] `.lesson-back` links to `../course.html`.
- [ ] Required elements present: `#readFill`, `#readPct`, `#miniFill`,
      `#miniPct`, `#lessonNav`, `#courseMap`.
- [ ] Frozen script order: `icons.js`, `lessons.js`, `lesson-engine.js`,
      `quiz.js`, `widgets.js`.
- [ ] Every `TeachWidgets.x("#id")` call has a matching `<div id="id">`.
- [ ] No leftover scaffold placeholders.

**Manifest & registration**
- [ ] `lessons.js` has one entry per lesson, `n` contiguous from 1.
- [ ] `data/courses.js` `meta` lesson count matches the manifest.
- [ ] `sections[]` ids match the glossary group ids in `lessons.js`.

**Gate**
- [ ] `node tools/validate.js` exits 0.
- [ ] `node tools/verify-pages.js` exits 0.
