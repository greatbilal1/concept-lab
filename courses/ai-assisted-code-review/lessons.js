/* ============================================================
   AI-Assisted Code Review — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "what-ai-review-excels-at", file: "lessons/0001-what-ai-review-excels-at.html", title: "What AI Code Review Is Good At", topic: "Strengths", anim: "Generic" },
  { n: 2, id: "ai-review-blind-spots", file: "lessons/0002-ai-review-blind-spots.html", title: "AI Blind Spots: Business Logic, Race Conditions, Architecture", topic: "Blind Spots", anim: "Generic" },
  { n: 3, id: "reviewing-diffs-with-skepticism", file: "lessons/0003-reviewing-diffs-with-skepticism.html", title: "Reviewing AI-Generated Diffs with Skepticism", topic: "Diff Skepticism", anim: "Generic" },
  { n: 4, id: "prompting-security-audits", file: "lessons/0004-prompting-security-audits.html", title: "Prompting for Security Audits and Vulnerabilities", topic: "Security Audits", anim: "Generic" },
  { n: 5, id: "automated-pr-summaries", file: "lessons/0005-automated-pr-summaries.html", title: "Automated PR Summaries and Risk Assessment", topic: "PR Summaries", anim: "Generic" },
  { n: 6, id: "linters-with-llm-review", file: "lessons/0006-linters-with-llm-review.html", title: "Combining Static Analysis Linters with LLM Review", topic: "Integrated Pipeline", anim: "Generic" },
  { n: 7, id: "preventing-review-fatigue", file: "lessons/0007-preventing-review-fatigue.html", title: "Preventing Review Fatigue and Rubber-Stamping", topic: "Review Fatigue", anim: "Generic" },
  { n: 8, id: "human-verification-gates", file: "lessons/0008-human-verification-gates.html", title: "Establishing Human Verification Gates", topic: "Verification Gates", anim: "Generic" }
];

/* ============================================================
   AI-Assisted Code Review — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "strengths", title: "Strengths & Metrics",
    terms: [
      { term: "Mechanical Review", def: "Checking for defects visible from the code alone, such as an unhandled None or a shared default, without knowing the business rules.", lesson: 1, tags: ["review","automation"] },
      { term: "PR Summary", def: "A short generated or written account of what a pull request changes. It can be wrong or incomplete, so it starts a review and does not replace it.", lesson: 5, tags: ["review","pr"] },
      { term: "Reviewer Ergonomics", def: "Shaping a change so it can be read well: one purpose, a manageable size, and a description that says why and where to look first.", lesson: 5, tags: ["workflow","ergonomics"] }
    ]
  },
  {
    id: "blind-spots", title: "Blind Spots & Vulnerabilities",
    terms: [
      { term: "AI Blind Spot", def: "A defect an AI reviewer can easily miss because the answer is not in what it was shown, such as a race, a business rule or how services fit together.", lesson: 2, tags: ["ai","safety"] },
      { term: "Package Hallucination", def: "A model naming a package that does not exist. Someone could publish malicious code under that name.", lesson: 3, tags: ["security","ai"] },
      { term: "IDOR", def: "Insecure Direct Object Reference: the application exposes an object's identifier and does not check that the requester may access that object.", lesson: 4, tags: ["security","owasp"] }
    ]
  },
  {
    id: "pipeline", title: "Pipeline Integration",
    terms: [
      { term: "Two-Layer Review Pipeline", def: "Deterministic checks (linters, type checkers, tests) run first; a model then comments on meaning, and a person decides.", lesson: 6, tags: ["ci","tooling"] },
      { term: "Static Analysis", def: "Examining source code without running it. It finds what its rules describe and proves nothing beyond them.", lesson: 6, tags: ["testing","quality"] },
      { term: "Blast Radius", def: "How much harm a defect can do: what it affects, how widely, and whether it can be undone.", lesson: 8, tags: ["architecture","risk"] }
    ]
  },
  {
    id: "governance", title: "Governance & Quality",
    terms: [
      { term: "Review Fatigue", def: "The drop in review attention when there is more change to read than a person can read carefully.", lesson: 7, tags: ["culture","management"] },
      { term: "Rubber-Stamping", def: "Approving a change without the reading that the approval implies.", lesson: 7, tags: ["quality","risk"] },
      { term: "Human Verification Gate", def: "A point a change cannot pass until a named kind of person has approved it.", lesson: 8, tags: ["governance","security"] }
    ]
  }
];
