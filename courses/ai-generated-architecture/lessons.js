/* ============================================================
   Working With AI-Generated Architecture — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "how-ai-introduces-drift", file: "lessons/0001-how-ai-introduces-drift.html", title: "How AI Agents Introduce Architectural Drift", topic: "Architectural Drift", anim: "Generic" },
  { n: 2, id: "enforcing-module-boundaries", file: "lessons/0002-enforcing-module-boundaries.html", title: "Enforcing Module Boundaries and Dependency Directions", topic: "Module Boundaries", anim: "Generic" },
  { n: 3, id: "avoiding-sprawling-files", file: "lessons/0003-avoiding-sprawling-files.html", title: "Avoiding Sprawling Single-Purpose Files and Duplication", topic: "File Organization", anim: "Generic" },
  { n: 4, id: "schema-and-contract-discipline", file: "lessons/0004-schema-and-contract-discipline.html", title: "Schema and Contract Discipline", topic: "Contracts", anim: "Generic" },
  { n: 5, id: "keeping-domain-models-pure", file: "lessons/0005-keeping-domain-models-pure.html", title: "Keeping Domain Models Pure", topic: "Domain Purity", anim: "Generic" },
  { n: 6, id: "refactoring-prototypes-to-production", file: "lessons/0006-refactoring-prototypes-to-production.html", title: "Refactoring AI Prototyped Code into Production Shape", topic: "Production Hardening", anim: "Generic" },
  { n: 7, id: "architectural-fitness-functions", file: "lessons/0007-architectural-fitness-functions.html", title: "Architectural Fitness Functions and Linting", topic: "Fitness Functions", anim: "Generic" },
  { n: 8, id: "long-term-maintainability", file: "lessons/0008-long-term-maintainability.html", title: "Long-Term Maintainability of AI-Assisted Codebases", topic: "Sustained Quality", anim: "Generic" }
];

/* ============================================================
   Working With AI-Generated Architecture — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "drift", title: "Drift & Boundaries",
    terms: [
      { term: "Architectural Drift", def: "The gap that grows between the intended design and the code, often one reasonable-looking shortcut at a time.", lesson: 1, tags: ["architecture","quality"] },
      { term: "Inward Dependency Rule", def: "Imports point from outer code (web, database) toward the domain rules, never the other way.", lesson: 2, tags: ["architecture","clean"] },
      { term: "Layer Contamination", def: "Core rule code importing a database, web or other outer module, which ties the rules to that tool.", lesson: 2, tags: ["architecture","smells"] }
    ]
  },
  {
    id: "schemas", title: "Schemas & Purity",
    terms: [
      { term: "Schema Discipline", def: "Stating the fields and types of data that crosses a boundary, and rejecting anything that does not match.", lesson: 4, tags: ["contracts","types"] },
      { term: "Pure Domain Model", def: "Business types and rules that need only the values passed in: no database, web request, file or clock.", lesson: 5, tags: ["architecture","domain"] },
      { term: "Extra Forbid", def: "A Pydantic setting that raises an error for unknown fields. The default is to ignore them.", lesson: 4, tags: ["pydantic","validation"] }
    ]
  },
  {
    id: "hardening", title: "Production Hardening",
    terms: [
      { term: "Happy-Path Myopia", def: "Code written as if input is always correct, requests arrive once and nothing fails halfway.", lesson: 6, tags: ["reliability","prototypes"] },
      { term: "Idempotency", def: "Repeating the same request has no extra effect beyond the first time.", lesson: 6, tags: ["api","reliability"] },
      { term: "Structured Logging", def: "Writing each log event as named fields, such as JSON, so it can be filtered.", lesson: 6, tags: ["observability","devops"] }
    ]
  },
  {
    id: "governance", title: "Fitness & Maintainability",
    terms: [
      { term: "Architectural Fitness Function", def: "An automated, objective check that the code still has a chosen structural or quality property.", lesson: 7, tags: ["ci","architecture"] },
      { term: "Circular Dependency", def: "Modules that import each other, directly or through other modules.", lesson: 7, tags: ["architecture","smells"] },
      { term: "Sustainable Velocity", def: "Being able to keep shipping at a steady pace because code health does not keep falling.", lesson: 8, tags: ["culture","craft"] }
    ]
  }
];
