# Resources — Data Structures

## Knowledge (primary sources)

- [Python design FAQ](https://docs.python.org/3/faq/design.html) and
  [time complexity page](https://docs.python.org/3/builtins/time-complexity.html)
  — how lists and dicts are built and what their operations cost.
- [Open Data Structures](https://opendatastructures.org/ods-python/) — Pat
  Morin's free textbook; used for linked lists and hash tables.
- Python official docs, `collections` module — the authoritative reference for
  `deque`, `Counter` and `defaultdict`; used for the built-in versions.

## Wisdom (practitioner insight)

- "Choose the data structure first, the algorithm second." — the recurring advice
  from experienced engineers; a good structure makes the algorithm obvious.
- Real code review feedback: a `list` used as a queue is a common, quiet
  performance bug — `pop(0)` is O(n). This is why the queue lesson exists.

## Gaps

- No single source covers "when to reach for which structure" well; that
  judgement is assembled from experience. The final lesson is our attempt to
  make it explicit.
