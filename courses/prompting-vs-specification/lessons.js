/* ============================================================
   Prompting vs Specification — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "why-clever-prompts-fail", file: "lessons/0001-why-clever-prompts-fail.html", title: "Why Clever Prompts Fail on Complex Tasks", topic: "Prompt Failure", anim: "Generic" },
  { n: 2, id: "anatomy-of-a-specification", file: "lessons/0002-anatomy-of-a-specification.html", title: "Anatomy of a Software Specification", topic: "Spec Anatomy", anim: "Generic" },
  { n: 3, id: "functional-reqs-vs-constraints", file: "lessons/0003-functional-reqs-vs-constraints.html", title: "Functional Requirements vs Implementation Constraints", topic: "Requirements", anim: "Generic" },
  { n: 4, id: "verifiable-acceptance-criteria", file: "lessons/0004-verifiable-acceptance-criteria.html", title: "Acceptance Criteria Agents Can Actually Verify", topic: "Acceptance Criteria", anim: "Generic" },
  { n: 5, id: "edge-cases-invariants-non-goals", file: "lessons/0005-edge-cases-invariants-non-goals.html", title: "Edge Cases, Invariants, and Non-Goals", topic: "Edge Cases", anim: "Generic" },
  { n: 6, id: "example-driven-specifications", file: "lessons/0006-example-driven-specifications.html", title: "Example-Driven Specifications", topic: "Concrete Examples", anim: "Generic" },
  { n: 7, id: "iterative-spec-refinement", file: "lessons/0007-iterative-spec-refinement.html", title: "Iterative Spec Refinement", topic: "Iteration", anim: "Generic" },
  { n: 8, id: "specs-as-living-contracts", file: "lessons/0008-specs-as-living-contracts.html", title: "Specs as Living Contracts for Humans and Machines", topic: "Living Contracts", anim: "Generic" }
];

/* ============================================================
   Prompting vs Specification — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "spec", title: "Specifications & Contracts",
    terms: [
      { term: "Software Specification", def: "A prompt, or a file it points to, that states the behaviour you will accept in a way that can be checked.", lesson: 1, tags: ["specs","engineering"] },
      { term: "Living Contract", def: "This course's name for a spec stored with the code, changed in the same commit and checked by something that can fail.", lesson: 8, tags: ["specs","quality"] },
      { term: "System Invariant", def: "Something that stays true for every valid input, such as the shares adding up to the bill.", lesson: 5, tags: ["architecture","invariants"] }
    ]
  },
  {
    id: "boundaries", title: "Requirements & Boundaries",
    terms: [
      { term: "Functional Requirement", def: "What the system does, as seen by whoever uses it; checkable without reading the source.", lesson: 3, tags: ["specs","requirements"] },
      { term: "Implementation Constraint", def: "A limit on how the code may be built, such as standard library only.", lesson: 3, tags: ["specs","constraints"] },
      { term: "Non-Goal", def: "Something that could reasonably be a goal but is explicitly chosen not to be.", lesson: 2, tags: ["specs","scope"] }
    ]
  },
  {
    id: "verification", title: "Verification & Grounding",
    terms: [
      { term: "Machine-Verifiable Criterion", def: "An acceptance condition that a command can answer pass or fail with no opinion involved.", lesson: 4, tags: ["testing","verification"] },
      { term: "Example-Driven Specification", def: "A spec that fixes the meaning of its rules with concrete inputs and expected results.", lesson: 6, tags: ["specs","examples"] },
      { term: "Golden Reference", def: "An existing file in the project that a spec names as the pattern to copy.", lesson: 6, tags: ["architecture","patterns"] }
    ]
  },
  {
    id: "iteration", title: "Discovery & Refinement",
    terms: [
      { term: "Iterative Spec Refinement", def: "Improving a spec by asking what is unclear, building, and writing each answer back into the file.", lesson: 7, tags: ["workflow","iteration"] },
      { term: "Architectural Drift", def: "A codebase slowly moving away from its intended design.", lesson: 8, tags: ["architecture","quality"] },
      { term: "Circuit Breaker", def: "A stated limit that halts an agent after repeated failed attempts and has it report.", lesson: 4, tags: ["ai","safety"] }
    ]
  }
];
