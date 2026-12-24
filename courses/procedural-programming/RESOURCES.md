# Resources: Procedural Programming

Sources for each lesson. Mostly official Python documentation.

## Knowledge (primary sources)

| Lesson | Topic | Source |
|---|---|---|
| 01 | A program is a sequence of steps | [Think Python, ch. 3](https://greenteapress.com/thinkpython2/html/thinkpython2004.html) |
| 02 | Naming a step | [Python — Defining Functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions) |
| 03 | Passing data in | [Python — More on Defining Functions: Default Argument Values](https://docs.python.org/3/tutorial/controlflow.html#default-argument-values) |
| 04 | Getting data out | [Python — Defining Functions: return](https://docs.python.org/3/tutorial/controlflow.html#defining-functions) |
| 05 | One job per procedure | [Google Python Style Guide: Function length](https://google.github.io/styleguide/pyguide.html#318-function-length), [Fowler: Function Length](https://martinfowler.com/bliki/FunctionLength.html) |
| 06 | Shared state and globals | [Python — The global statement](https://docs.python.org/3/reference/simple_stmts.html#the-global-statement) |
| 07 | Grouping steps into a module | [Python — Modules](https://docs.python.org/3/tutorial/modules.html) |
| 08 | Importing and reusing | [Python — More on Modules](https://docs.python.org/3/tutorial/modules.html#more-on-modules) |
| 09 | Where procedural code breaks down | [Fowler: Data Clump](https://martinfowler.com/bliki/DataClump.html), [Python — Classes](https://docs.python.org/3/tutorial/classes.html) |
| 10 | Putting it together | [Python — __main__](https://docs.python.org/3/library/__main__.html#idiomatic-usage) |

## Wisdom (how to use these)
- Read the primary source *after* the lesson, not before. The lesson gives you the
  mental model; the docs give you the precise wording and the edge cases.
- The `tutorial/` pages are the explanation; the `reference/` pages are the
  grammar. When a lesson cites the tutorial, the reference page for the same
  construct is worth a look too.
- Lesson 09 cites the Classes chapter deliberately. Read the first few paragraphs
  and notice that it is describing the exact problem this course ends on — that is
  the bridge into the OOP course.

## Gaps
- "Procedural programming" and "one job per procedure" are styles, not Python
  features, so lessons 01, 05 and 09 cite books and style guides.
