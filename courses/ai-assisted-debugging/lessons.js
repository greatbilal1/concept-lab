/* ============================================================
   AI-Assisted Debugging — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "evidence-vs-ai-confidence", file: "lessons/0001-evidence-vs-ai-confidence.html", title: "Evidence vs AI Confidence: Don't Believe, Verify", topic: "Evidence-First", anim: "Generic" },
  { n: 2, id: "feeding-stack-traces-logs", file: "lessons/0002-feeding-stack-traces-logs.html", title: "Feeding Stack Traces, Logs, and Error Outputs", topic: "Error Context", anim: "Generic" },
  { n: 3, id: "minimal-reproducible-examples", file: "lessons/0003-minimal-reproducible-examples.html", title: "Isolating Minimal Reproducible Examples for the Agent", topic: "Repro Isolation", anim: "Generic" },
  { n: 4, id: "hypothesis-generation-elimination", file: "lessons/0004-hypothesis-generation-elimination.html", title: "Hypothesis Generation and Structured Elimination", topic: "Scientific Method", anim: "Generic" },
  { n: 5, id: "bisection-git-debugging", file: "lessons/0005-bisection-git-debugging.html", title: "Bisection and Git Debugging with Agents", topic: "Git Bisection", anim: "Generic" },
  { n: 6, id: "logic-errors-vs-syntax-errors", file: "lessons/0006-logic-errors-vs-syntax-errors.html", title: "Debugging Logic Errors vs Syntax Errors", topic: "Error Types", anim: "Generic" },
  { n: 7, id: "sycophantic-false-fixes", file: "lessons/0007-sycophantic-false-fixes.html", title: "Guarding Against Sycophantic False Fixes", topic: "False Fixes", anim: "Generic" },
  { n: 8, id: "codifying-root-cause-into-test", file: "lessons/0008-codifying-root-cause-into-test.html", title: "Codifying the Root Cause into a Regression Test", topic: "Regression Defense", anim: "Generic" }
];

/* ============================================================
   AI-Assisted Debugging — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "evidence", title: "Evidence & Diagnostics",
    terms: [
      { term: "Evidence-First Debugging", def: "Checking each explanation against what the program actually did before changing code.", lesson: 1, tags: ["debugging","evidence"] },
      { term: "Traceback", def: "Python's report of the calls that led to an unhandled exception, most recent last, ending with the exception type and message.", lesson: 2, tags: ["debugging","python"] },
      { term: "Minimal Reproducible Example", def: "As little code as possible that is complete and still shows the problem when run.", lesson: 3, tags: ["debugging","isolation"] }
    ]
  },
  {
    id: "methodology", title: "Scientific Methodology",
    terms: [
      { term: "Scientific Debugging", def: "Forming a hypothesis, predicting what it implies, testing the prediction, then refining or rejecting it.", lesson: 4, tags: ["debugging","methodology"] },
      { term: "Falsification Experiment", def: "A check whose result could rule a hypothesis out.", lesson: 4, tags: ["debugging","testing"] },
      { term: "Git Bisection", def: "A binary search between a known good and a known bad commit for the first one that changed the behaviour.", lesson: 5, tags: ["git","debugging"] }
    ]
  },
  {
    id: "failure-modes", title: "Error Classes & Pitfalls",
    terms: [
      { term: "Silent Logic Error", def: "A wrong result from a program that runs without raising any exception.", lesson: 6, tags: ["debugging","logic"] },
      { term: "Sycophantic False Fix", def: "A change that satisfies the test or the request without fixing the fault, for example by copying the expected value.", lesson: 7, tags: ["ai","safety"] },
      { term: "Agent Thrashing", def: "Repeated untested edits that pile up without bringing the bug closer to a cause.", lesson: 4, tags: ["ai","debugging"] }
    ]
  },
  {
    id: "defense", title: "Regression Defense",
    terms: [
      { term: "Regression Test", def: "A test kept to fail if a fixed fault comes back.", lesson: 8, tags: ["testing","quality"] },
      { term: "Root Cause", def: "The mistake that produces the symptom, such as a > where the rule says >=.", lesson: 1, tags: ["debugging","analysis"] },
      { term: "Circuit Breaker", def: "A stopping rule set in advance, such as restarting after two failed corrections.", lesson: 4, tags: ["ai","safety"] }
    ]
  }
];
