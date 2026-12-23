/* ============================================================
   Refactoring & Technical Debt — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "what-is-technical-debt", file: "lessons/0001-what-is-technical-debt.html", title: "What Is Technical Debt? Deliberate vs Accidental", topic: "Debt Concepts", anim: "Generic" },
  { n: 2, id: "the-refactoring-discipline", file: "lessons/0002-the-refactoring-discipline.html", title: "The Refactoring Discipline: Preserving Observable Behavior", topic: "Discipline", anim: "Generic" },
  { n: 3, id: "characterization-tests", file: "lessons/0003-characterization-tests.html", title: "Characterization Tests: Safety Nets for Legacy Code", topic: "Legacy Code", anim: "Generic" },
  { n: 4, id: "extract-method-rename-variable", file: "lessons/0004-extract-method-rename-variable.html", title: "Extract Method and Rename Variable", topic: "Workhorse Refactorings", anim: "Generic" },
  { n: 5, id: "replace-primitives-with-objects", file: "lessons/0005-replace-primitives-with-objects.html", title: "Replacing Primitives with Objects and Value Objects", topic: "Primitive Obsession", anim: "Generic" },
  { n: 6, id: "the-strangler-fig-pattern", file: "lessons/0006-the-strangler-fig-pattern.html", title: "The Strangler Fig Pattern for Large Refactors", topic: "Architectural Refactoring", anim: "Generic" },
  { n: 7, id: "the-boy-scout-rule", file: "lessons/0007-the-boy-scout-rule.html", title: "Paying Down Debt in Iterative Slices (Boy Scout Rule)", topic: "Continuous Cleanup", anim: "Generic" },
  { n: 8, id: "communicating-debt-to-stakeholders", file: "lessons/0008-communicating-debt-to-stakeholders.html", title: "Communicating Debt and Quality to Stakeholders", topic: "Engineering Leadership", anim: "Generic" }
];

/* ============================================================
   Refactoring & Technical Debt — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "concepts", title: "Debt Concepts & Models",
    terms: [
      { term: "Technical Debt", def: "Ward Cunningham's comparison for deficiencies inside a system that make it harder to change. You pay interest in extra effort and principal to remove them.", lesson: 1, tags: ["craft","architecture"] },
      { term: "Debt Quadrant", def: "Martin Fowler's sorting of technical debt into deliberate or inadvertent, and prudent or reckless.", lesson: 1, tags: ["craft","management"] },
      { term: "Cognitive Drag", def: "The extra effort of reading and understanding unclear code before you can change it safely.", lesson: 1, tags: ["craft","readability"] }
    ]
  },
  {
    id: "discipline", title: "Refactoring Discipline",
    terms: [
      { term: "Two Hats Discipline", def: "Keeping two kinds of work apart: adding behaviour, or restructuring in behaviour-preserving steps. You wear one hat at a time.", lesson: 2, tags: ["refactoring","discipline"] },
      { term: "Extract Method", def: "Also called Extract Function: move a fragment into a new function named after its job, and call it.", lesson: 4, tags: ["refactoring","techniques"] },
      { term: "Rename Symbol", def: "Change a name so it says what the thing is, updating every place that uses it.", lesson: 4, tags: ["refactoring","naming"] }
    ]
  },
  {
    id: "patterns", title: "Smells & Migration",
    terms: [
      { term: "Primitive Obsession", def: "Using raw numbers and strings for ideas that have their own rules, such as money with a currency.", lesson: 5, tags: ["craft","smells"] },
      { term: "Value Object", def: "An object compared by its contents, not its identity, and best kept immutable.", lesson: 5, tags: ["architecture","domain"] },
      { term: "Strangler Fig Pattern", def: "Replacing a system gradually: new code grows beside the old and takes over piece by piece.", lesson: 6, tags: ["architecture","migration"] }
    ]
  },
  {
    id: "practice", title: "Continuous Practice",
    terms: [
      { term: "Characterization Test", def: "A test that records what existing code actually does, so you notice when a change alters it.", lesson: 3, tags: ["testing","legacy"] },
      { term: "Boy Scout Rule", def: "Also called the camp site rule: leave the code you work in a bit better than you found it.", lesson: 7, tags: ["craft","culture"] },
      { term: "Cycle Time", def: "As used here, the time from starting a change to having it in front of users.", lesson: 8, tags: ["metrics","management"] }
    ]
  }
];
