# Notes — SQL & Relational Databases

## Decisions
- One running example: a small online shop with 6 users, 6 products and 12 orders. It is the sample shop of
  the labs and the code box (`SHOP_TABLES` and `SHOP_ROWS` in `assets/js/teach/widgets.js`). If you change
  those rows, build the lessons again: the text, traces and quizzes use the numbers.
- Every query was run, and its result pasted, by `tools/write-lesson.js` (`{ sql: "…" }`). "Try it" opens it
  in the code box.
- Everything runs in SQLite. Where PostgreSQL behaves differently, the lesson says so; those claims were run
  in PostgreSQL 17.
- Joins are left to the SQL Joins course. Results show ids until then.

## Goes stale
- Lesson 6: SQLite does not check foreign keys by default. Its documentation says a later version might.
  Checked 26 December 2026.
