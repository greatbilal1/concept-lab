/* ============================================================
   SQL & Relational Databases — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-relational-model-and-tables", file: "lessons/0001-the-relational-model-and-tables.html", title: "The relational model and tables", topic: "The Relational Model & Tables", anim: "Code" },
  { n: 2, id: "tables-data-types-and-constraints", file: "lessons/0002-tables-data-types-and-constraints.html", title: "Tables, data types, and constraints", topic: "The Relational Model & Tables", anim: "Code" },
  { n: 3, id: "querying-data-with-select-and-where", file: "lessons/0003-querying-data-with-select-and-where.html", title: "Querying data with SELECT and WHERE", topic: "Declarative Querying & Filtering", anim: "Code" },
  { n: 4, id: "the-mystery-of-null-and-three-valued-logic", file: "lessons/0004-the-mystery-of-null-and-three-valued-logic.html", title: "The mystery of NULL and three-valued logic", topic: "Declarative Querying & Filtering", anim: "Code" },
  { n: 5, id: "inserting-updating-and-deleting-records", file: "lessons/0005-inserting-updating-and-deleting-records.html", title: "Inserting, updating, and deleting records", topic: "Data Manipulation & Constraints", anim: "Code" },
  { n: 6, id: "foreign-keys-and-referential-integrity", file: "lessons/0006-foreign-keys-and-referential-integrity.html", title: "Foreign keys and referential integrity", topic: "Data Manipulation & Constraints", anim: "Code" },
  { n: 7, id: "aggregations-count-sum-and-group-by", file: "lessons/0007-aggregations-count-sum-and-group-by.html", title: "Aggregations: COUNT, SUM, and GROUP BY", topic: "Aggregations & Analytics", anim: "Code" },
  { n: 8, id: "filtering-groups-with-having", file: "lessons/0008-filtering-groups-with-having.html", title: "Filtering groups with HAVING", topic: "Aggregations & Analytics", anim: "Code" }
];

/* ============================================================
   SQL & Relational Databases — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "relational-foundations", title: "The Relational Model & Tables",
    terms: [
      { term: "Relational model", def: "The idea of keeping data in tables that store each fact once and point to each other with keys. The software that does this is called an RDBMS, a relational database management system.", lesson: 1, tags: ["rdbms"] },
      { term: "Table", def: "A set of rows about one kind of thing, such as users. Every row has the same columns.", lesson: 1, tags: ["database"] },
      { term: "Row", def: "One of the things a table holds, such as one user or one order.", lesson: 1, tags: ["database"] },
      { term: "Column", def: "One fact that a table keeps about each of its rows, such as the country of a user.", lesson: 1, tags: ["database"] },
      { term: "Primary key", def: "The column that says which row you mean. No two rows have the same value in it. It can also be several columns together.", lesson: 1, tags: ["keys"] },
      { term: "Query", def: "A question you ask a database, written in SQL.", lesson: 1, tags: ["sql"] },
      { term: "Declarative", def: "Saying what result you want, and leaving the steps to the computer. SQL works this way.", lesson: 1, tags: ["sql"] },
      { term: "Query planner", def: "The part of a database that chooses how to find the rows a query asks for.", lesson: 1, tags: ["engine"] },
      { term: "Constraint", def: "A rule in the table that the database checks on every write, such as NOT NULL or UNIQUE.", lesson: 2, tags: ["constraints"] },
      { term: "CHECK constraint", def: "A rule that refuses a value for which its test is false. It lets NULL through.", as: ["CHECK"], lesson: 2, tags: ["constraints"] }
    ]
  },
  {
    id: "sql-queries", title: "Declarative Querying & Filtering",
    terms: [
      { term: "SQL", def: "The language for asking questions of a relational database and changing its data.", lesson: 1, tags: ["sql"] },
      { term: "WHERE clause", def: "The part of a query that keeps only the rows for which a condition is true.", as: ["WHERE"], lesson: 3, tags: ["sql"] },
      { term: "NULL", def: "The sign that no value is known. It is not zero and not an empty text.", lesson: 4, tags: ["data"] },
      { term: "Three-valued logic", def: "The logic SQL uses: a test is true, false or unknown. Comparing with NULL gives unknown.", lesson: 4, tags: ["logic"] },
      { term: "COALESCE", def: "A function that returns the first of its values that is not NULL.", lesson: 4, tags: ["data"] }
    ]
  },
  {
    id: "dml-mutations", title: "Data Manipulation & Constraints",
    terms: [
      { term: "RETURNING", def: "The end of an INSERT, UPDATE or DELETE that shows the rows it touched. It is an extension in SQLite and PostgreSQL.", lesson: 5, tags: ["dml"] },
      { term: "Transaction", def: "A group of changes that you keep together with COMMIT or undo together with ROLLBACK.", lesson: 5, tags: ["dml"] },
      { term: "Foreign key", def: "A column that holds a key of another table, or of its own table. The database refuses a value that does not exist there.", lesson: 6, tags: ["keys"] },
      { term: "Referential integrity", def: "The promise that every foreign key points to a row that exists, or is NULL.", lesson: 6, tags: ["integrity"] },
      { term: "Parent row", def: "The row that a foreign key points to, such as the user of an order.", as: ["parent"], lesson: 6, tags: ["keys"] },
      { term: "Child row", def: "A row whose foreign key points to another row, such as an order that points to its user.", as: ["children"], lesson: 6, tags: ["keys"] },
      { term: "Orphan", def: "A row that points to a row that does not exist.", lesson: 6, tags: ["integrity"] },
      { term: "Index", def: "A sorted list that lets a database find rows quickly, without reading the whole table.", lesson: 6, tags: ["engine"] },
      { term: "Cascade delete", def: "A rule on a foreign key: when a row is deleted, the rows that point to it are deleted too.", as: ["CASCADE"], lesson: 6, tags: ["integrity"] }
    ]
  },
  {
    id: "aggregations", title: "Aggregations & Analytics",
    terms: [
      { term: "Aggregate function", def: "A function that takes many rows and returns one value, such as COUNT, SUM or AVG.", lesson: 7, tags: ["aggregations"] },
      { term: "GROUP BY", def: "The part of a query that puts rows with the same value in one group. The result has one row for each group.", lesson: 7, tags: ["sql"] },
      { term: "HAVING clause", def: "The part of a query that keeps only the groups for which a condition is true.", as: ["HAVING"], lesson: 8, tags: ["sql"] }
    ]
  }
];
