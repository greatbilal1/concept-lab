# Lesson quality standard

What a lesson must do before its course stops being a draft. `validate.js` and
`verify-pages.js` check that a page is built correctly. This page is about
whether it teaches.

## Score it

Give each row 0 (missing or template text), 1 (partly) or 2 (fully).

| # | Check | 2 points looks like | 0 points looks like |
|---|---|---|---|
| 1 | **Hook** | Opens with a question, surprise or problem the learner recognises | Opens with a list of the topics covered |
| 2 | **One outcome** | The "Win" is something the learner can do and test today | "You know how to select and tune…" |
| 3 | **Concrete example** | One real example, with real values, carried through the lesson. In a rebuilt course, the same one in every lesson | Only definitions and lists |
| 4 | **Correct** | Every code sample has been run, every number worked out or sourced | Never checked, or known to be wrong |
| 5 | **Useful visual or trace** | Shows the idea changing step by step, using the lesson's own example | Would fit any other lesson unchanged |
| 6 | **Practice** | The learner changes or makes something and sees the result: a value, a line of code, a decision | Only reads, or gets "audit your project" |
| 7 | **Quiz** | Wrong options are mistakes people really make; `why` explains them | Joke options, or the right one is clearly the longest |
| 8 | **Real source** | Links to a specific page, paper or chapter that supports the lesson | "Industry standards and best practices" |

**Pass:** 13 or more out of 16, with 2 points on both **Correct** and **Real source**.

A course leaves draft when every lesson passes.

## How to check "Correct"

- Run each code sample exactly as shown. Paste the real output, including errors.
- Check counts at both ends: does the range include zero?
- For a claim that can change (prices, limits, versions), link the source and give the date.
- If you cannot confirm it, remove it.

## The second reader's checklist

A person or a fresh AI session that did not write the course, and sees only the pages.

- [ ] Open every source link. Does that page say what the lesson says?
- [ ] Copy every code sample from the page and run it. Do you get what the lesson shows?
- [ ] Do every lab from its task alone. Get it wrong once: do the checks and hints help?
- [ ] Solve each lab in a different way from the solution. Do the checks accept it?
- [ ] Take each quiz before reading. If you can guess the answers, the options are too easy.
- [ ] For each wrong option, name the mistake behind it. If you cannot, replace it.
- [ ] Does each lesson carry on the course's running example, and let you change something?
- [ ] Does everything that goes stale have a date, and is it still true today?
- [ ] Score every lesson out of 16 and put the scores in the pull request, with what you found.

Below 13, or below 2 on **Correct** or **Real source**, goes back to the writer.

## Rebuilding a course

Follow [REWRITE_GUIDE.md](REWRITE_GUIDE.md). The [RAG course](../courses/rag/course.html) is the model.

## Two examples

Scored on 23 December 2026.

| Check | [Bits and binary](../courses/how-computers-work/lessons/0001-bits-and-binary.html) | [Document parsing and chunking, before its rewrite](https://github.com/greatbilal1/concept-lab/blob/1f0f597/courses/rag/lessons/0003-document-parsing-and-chunking.html) |
|---|---|---|
| Hook | 2: every photo and song is a row of switches | 0: a list of four techniques |
| One outcome | 2: count in binary on your fingers | 1: a real skill, but nothing to test |
| Concrete example | 2: `1011` is worked through in full | 1: good code, but no document is ever split |
| Correct | 2: after fixing two counts that forgot zero | 0: not run or checked |
| Visual or trace | 2: traces the same `1011` | 0: traces `execute_flow()`, which returns `True` |
| Practice | 2: convert numbers both ways | 1: fill-in is relevant, next steps are generic |
| Quiz | 1: fair options, but `why` skips the wrong ones | 0: "The computer crashes" |
| Real source | 1: names chapters, but has no link | 0: "Industry standards and best practices" |
| **Total** | **14: not yet, needs a source link** | **3: rewrite** |

To fix the second lesson: take one short document, split it three ways, show the
actual chunks, and ask the learner which chunk would answer a question.

### Before a rebuild: the Flexbox lesson

[Flexbox: one-dimensional layout](https://github.com/greatbilal1/concept-lab/blob/0e5d197/courses/css-layout/lessons/0005-flexbox-one-dimensional-layout.html),
as it was before it got a lab. Scored on 25 December 2026. It passed a fact-check and every automatic check.

| Check | Score |
|---|---|
| Hook | 1: "used to be a meme" is a start, then a list of topics |
| One outcome | 1: "build flexible, responsive layouts" is a real skill, but nothing to test today |
| Concrete example | 0: never shows a flexbox, or any HTML |
| Correct | 0: the facts are right, but the "perfect center" code does not centre from top to bottom. It has `#` comments, which CSS does not have, so the browser drops the next line |
| Visual or trace | 0: the trace prints "items centered vertically" instead of showing it |
| Practice | 1: three missing words to fill in; the next steps are real tasks, but nothing checks them |
| Quiz | 0: "The item will double in size every second"; the right answer is the longest in three of four |
| Real source | 2: the exact MDN page |
| **Total** | **5: rebuild** |

What the rebuild changes: show a real navigation bar, let the learner switch each property and watch
the boxes move, and check their own bar by where the boxes end up.

See also [`QUIZ_TEMPLATE.md`](./QUIZ_TEMPLATE.md).
