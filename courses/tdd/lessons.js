/* ============================================================
   Test-Driven Development — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "red-green-refactor", file: "lessons/0001-red-green-refactor.html", title: "The TDD Rhythm: Red, Green, Refactor", topic: "TDD Rhythm", anim: "Generic" },
  { n: 2, id: "writing-the-failing-test", file: "lessons/0002-writing-the-failing-test.html", title: "Writing the Failing Test First", topic: "Test First", anim: "Generic" },
  { n: 3, id: "simplest-thing-that-could-work", file: "lessons/0003-simplest-thing-that-could-work.html", title: "The Simplest Thing That Could Possibly Work", topic: "Minimalism", anim: "Generic" },
  { n: 4, id: "the-refactor-step", file: "lessons/0004-the-refactor-step.html", title: "The Refactor Step: Improving Without Breaking", topic: "Refactoring", anim: "Generic" },
  { n: 5, id: "tdd-as-a-design-tool", file: "lessons/0005-tdd-as-a-design-tool.html", title: "TDD as a Design Tool: Interface-First Thinking", topic: "Design Impact", anim: "Generic" },
  { n: 6, id: "inside-out-vs-outside-in", file: "lessons/0006-inside-out-vs-outside-in.html", title: "Inside-Out vs Outside-In TDD", topic: "TDD Styles", anim: "Generic" },
  { n: 7, id: "tdd-traps-and-dogmatism", file: "lessons/0007-tdd-traps-and-dogmatism.html", title: "Common TDD Traps and Dogmatism", topic: "Anti-Patterns", anim: "Generic" },
  { n: 8, id: "when-tdd-shines", file: "lessons/0008-when-tdd-shines.html", title: "When TDD Shines and When to Prototype", topic: "Pragmatic Practice", anim: "Generic" }
];

/* ============================================================
   Test-Driven Development — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "rhythm", title: "TDD Rhythm & Cycles",
    terms: [
      { term: "Red-Green-Refactor", def: "The TDD loop: write a test and see it fail, write enough code to pass it, then tidy the code with the tests still passing.", lesson: 1, tags: ["tdd","patterns"] },
      { term: "Test-First", def: "Writing an automated test before the code that will make it pass.", lesson: 2, tags: ["tdd","methodology"] },
      { term: "Triangulation", def: "Adding a second, different example so that a fixed answer can no longer pass and the code needs a general rule.", lesson: 3, tags: ["tdd","techniques"] }
    ]
  },
  {
    id: "design", title: "Design & Principles",
    terms: [
      { term: "Refactoring", def: "Changing internal structure to make code easier to understand and cheaper to modify, without changing observable behaviour.", lesson: 4, tags: ["tdd","craft"] },
      { term: "YAGNI", def: "You Aren't Gonna Need It: do not build a capability for a future need until the need is real. It does not excuse skipping refactoring or tests.", lesson: 3, tags: ["tdd","principles"] },
      { term: "Interface-First Design", def: "Deciding how code is called, by writing the call in a test, before deciding how it works inside.", lesson: 5, tags: ["tdd","architecture"] }
    ]
  },
  {
    id: "schools", title: "Schools of TDD",
    terms: [
      { term: "Chicago School", def: "Also called classical TDD: use real objects when practical and check the resulting state.", lesson: 6, tags: ["tdd","schools"] },
      { term: "London School", def: "Also called mockist TDD: replace collaborators with mocks and check which calls were made.", lesson: 6, tags: ["tdd","schools"] },
      { term: "Spike Solution", def: "The simplest possible program written to explore a potential solution and learn something.", lesson: 8, tags: ["tdd","prototyping"] }
    ]
  },
  {
    id: "quality", title: "Quality & Regressions",
    terms: [
      { term: "Defect Reproduction Test", def: "A test that fails because of a reported bug, written before the fix.", lesson: 8, tags: ["tdd","debugging"] },
      { term: "Test Friction", def: "Trouble writing a test, such as long setup or unpredictable results. A reason to look at the design, not proof it is wrong.", lesson: 5, tags: ["tdd","architecture"] },
      { term: "Code Smell", def: "A surface sign in code that may point to a deeper design problem.", lesson: 4, tags: ["tdd","quality"] }
    ]
  }
];
