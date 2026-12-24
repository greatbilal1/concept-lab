/* ============================================================
   AI-Assisted Refactoring — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "test-suite-as-safety-net", file: "lessons/0001-test-suite-as-safety-net.html", title: "The Test Suite as the Mandatory Safety Net", topic: "Safety Net", anim: "Generic" },
  { n: 2, id: "mechanical-refactorings", file: "lessons/0002-mechanical-refactorings.html", title: "Mechanical Refactorings: Renames, Modernizations, Type Additions", topic: "Mechanical Tasks", anim: "Generic" },
  { n: 3, id: "bulk-codemods-ast-transforms", file: "lessons/0003-bulk-codemods-ast-transforms.html", title: "Bulk Codemods and AST Transformations with AI", topic: "Codemods", anim: "Generic" },
  { n: 4, id: "step-by-step-monolith-decomposition", file: "lessons/0004-step-by-step-monolith-decomposition.html", title: "Step-by-Step Monolith Decomposition", topic: "Monolith Decomposition", anim: "Generic" },
  { n: 5, id: "extracting-services-modules", file: "lessons/0005-extracting-services-modules.html", title: "Extracting Services and Modules with Agent Guidance", topic: "Service Extraction", anim: "Generic" },
  { n: 6, id: "verifying-invariants-multi-file-diffs", file: "lessons/0006-verifying-invariants-multi-file-diffs.html", title: "Verifying Invariants Across Large Multi-File Diffs", topic: "Multi-File Verification", anim: "Generic" },
  { n: 7, id: "rollback-strategies-atomic-commits", file: "lessons/0007-rollback-strategies-atomic-commits.html", title: "Rollback Strategies and Atomic Commit Discipline", topic: "Rollback Discipline", anim: "Generic" },
  { n: 8, id: "post-refactor-performance-audits", file: "lessons/0008-post-refactor-performance-audits.html", title: "Post-Refactor Performance and Regression Audits", topic: "Performance Audits", anim: "Generic" }
];

/* ============================================================
   AI-Assisted Refactoring — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "safety", title: "Safety & Mechanics",
    terms: [
      { term: "Characterization test", def: "A test that records what existing code does now, before it is changed.", lesson: 1, tags: ["refactoring","safety"] },
      { term: "Mechanical Refactoring", def: "A change that follows a rule you can state completely, such as a rename or adding type hints.", lesson: 2, tags: ["refactoring","automation"] },
      { term: "AST Codemod", def: "A program that reads source as a syntax tree and rewrites it. Plain ast.unparse drops comments and formatting.", lesson: 3, tags: ["tooling","ast"] }
    ]
  },
  {
    id: "decomposition", title: "Decomposition & Seams",
    terms: [
      { term: "Refactoring", def: "Changing how code is built without changing what it does.", lesson: 4, tags: ["architecture","refactoring"] },
      { term: "Re-export", def: "Keeping an old import path working by importing the moved name back into the old module.", lesson: 4, tags: ["architecture","compatibility"] },
      { term: "Branch by abstraction", def: "Putting a layer in front of old code so a replacement can grow behind it.", lesson: 5, tags: ["patterns","architecture"] }
    ]
  },
  {
    id: "verification", title: "Verification & Git",
    terms: [
      { term: "Parallel change", def: "Add the new form, move callers over, then remove the old form.", lesson: 6, tags: ["typing","verification"] },
      { term: "Atomic Commit", def: "A commit holding one complete change that leaves the tests passing.", lesson: 7, tags: ["git","workflow"] },
      { term: "Instant Rollback", def: "Returning quickly to the last committed state. git reset --hard does this but discards uncommitted work.", as: ["rollback","revert"], lesson: 7, tags: ["git","safety"] }
    ]
  },
  {
    id: "performance", title: "Performance & Auditing",
    terms: [
      { term: "N+1 Query Regression", def: "One query for a list, then one more for each item in it.", as: ["N+1"], lesson: 8, tags: ["performance","databases"] },
      { term: "Query Count Assertion", def: "A test that limits or compares how many queries an operation runs.", as: ["query count"], lesson: 8, tags: ["testing","performance"] }
    ]
  }
];
