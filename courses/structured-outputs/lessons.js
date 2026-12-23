/* ============================================================
   Structured Outputs & JSON — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "why-free-form-text-breaks-software", file: "lessons/0001-why-free-form-text-breaks-software.html", title: "Why Free-Form Text Breaks Downstream Software", topic: "Software Integration", anim: "Generic" },
  { n: 2, id: "json-mode-vs-constrained-decoding", file: "lessons/0002-json-mode-vs-constrained-decoding.html", title: "JSON Mode vs Constrained Decoding (Grammar Sampling)", topic: "Constrained Decoding", anim: "Generic" },
  { n: 3, id: "defining-strict-schemas-pydantic-zod", file: "lessons/0003-defining-strict-schemas-pydantic-zod.html", title: "Defining Strict Schemas with JSON Schema and Pydantic/Zod", topic: "Schema Authoring", anim: "Generic" },
  { n: 4, id: "extracting-data-unstructured-text", file: "lessons/0004-extracting-data-unstructured-text.html", title: "Extracting Structured Data from Unstructured Text", topic: "Information Extraction", anim: "Generic" },
  { n: 5, id: "handling-missing-fields-nulls", file: "lessons/0005-handling-missing-fields-nulls.html", title: "Handling Missing Fields, Nulls, and Schema Mismatches", topic: "Missing Data", anim: "Generic" },
  { n: 6, id: "json-repair-loop-self-correction", file: "lessons/0006-json-repair-loop-self-correction.html", title: "The JSON Repair Loop: Self-Correction with Error Feedback", topic: "Self-Correction", anim: "Generic" },
  { n: 7, id: "nested-objects-arrays-enums", file: "lessons/0007-nested-objects-arrays-enums.html", title: "Nested Objects, Arrays, and Enums in Output Schemas", topic: "Complex Schemas", anim: "Generic" },
  { n: 8, id: "production-schema-migration-compatibility", file: "lessons/0008-production-schema-migration-compatibility.html", title: "Production Schema Migration and Backward Compatibility", topic: "Schema Evolution", anim: "Generic" }
];

/* ============================================================
   Structured Outputs & JSON — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "integration", title: "Contracts",
    terms: [
      { term: "Structured Output", def: "Model output made to follow a schema you supply, so code can parse it.", lesson: 1 },
      { term: "Data Contract", def: "The agreed keys, types and allowed values that both sides rely on.", lesson: 1 },
      { term: "Extraction", def: "Copying facts out of free text into named fields.", lesson: 4 }
    ]
  },
  {
    id: "decoding", title: "Generation",
    terms: [
      { term: "JSON Mode", def: "A provider setting aimed at valid JSON that does not ensure your schema.", lesson: 2 },
      { term: "Constrained Decoding", def: "Removing, before each token is chosen, the tokens that could not lead to a valid result.", lesson: 2 },
      { term: "Stop Reason", def: "The field saying why generation ended; check it before parsing.", lesson: 4 }
    ]
  },
  {
    id: "authoring", title: "Schemas",
    terms: [
      { term: "JSON Schema", def: "A JSON document that describes what other JSON must look like.", lesson: 3 },
      { term: "Pydantic", def: "A Python library that builds schemas from classes and validates data against them.", lesson: 3 },
      { term: "Zod", def: "A TypeScript schema and validation library.", lesson: 3 },
      { term: "Enum", def: "A fixed list of allowed values.", lesson: 7 },
      { term: "Nullable", def: "Allowed to be null; separate from whether the key may be left out.", lesson: 5 }
    ]
  },
  {
    id: "resilience", title: "Failures and change",
    terms: [
      { term: "Repair Loop", def: "Validating a reply and asking again with the specific errors, a limited number of times.", lesson: 6 },
      { term: "Backward Compatible", def: "New readers can read old data.", lesson: 8 },
      { term: "Forward Compatible", def: "Old readers can read new data.", lesson: 8 }
    ]
  }
];
