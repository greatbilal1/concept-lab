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
| 3 | **Concrete example** | One real example, with real values, carried through the lesson | Only definitions and lists |
| 4 | **Correct** | Every code sample has been run, every number worked out or sourced | Never checked, or known to be wrong |
| 5 | **Useful visual or trace** | Shows the idea changing step by step, using the lesson's own example | Would fit any other lesson unchanged |
| 6 | **Practice** | The learner produces something: a value, a line of code, a decision | Only reads, or gets "audit your project" |
| 7 | **Quiz** | Wrong options are mistakes people really make; `why` explains them | Joke options, or the right one is clearly the longest |
| 8 | **Real source** | Links to a specific page, paper or chapter that supports the lesson | "Industry standards and best practices" |

**Pass:** 13 or more out of 16, with 2 points on both **Correct** and **Real source**.

A course leaves draft when every lesson passes.

## How to check "Correct"

- Run each code sample exactly as shown. Paste the real output, including errors.
- Check counts at both ends: does the range include zero?
- For a claim that can change (prices, limits, versions), link the source and give the date.
- If you cannot confirm it, remove it.

## Rewriting a draft course

The [RAG course](../courses/rag/course.html) is the model. What worked there:

1. Before writing, choose one small example for the whole course, whose failures show up when the code runs.
2. Let a script run the samples and paste their real output and trace values. Do not type them.
3. Look for a source for every claim. Drop fixed numbers and "always" rules that no source backs.
4. Label samples that need a package or a key, and check them against the current official docs.
5. Write fill-in blanks as `<0>`, `<1>`. The old template used `{0}`, which shows no input box.
6. Escape `<` as `&lt;` in trace values. They are inserted as HTML.
7. Update the course's terms in `data/glossary.js` too.
8. When every lesson passes, remove `draft: true` and the notice on the course page together.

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

See also [`QUIZ_TEMPLATE.md`](./QUIZ_TEMPLATE.md).
