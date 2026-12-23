/* ============================================================
   When to Trust AI-Generated Code — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "calibrating-trust-risk-zones", file: "lessons/0001-calibrating-trust-risk-zones.html", title: "Calibrating Trust: High-Risk vs Low-Risk Code", topic: "Trust Calibration", anim: "Generic" },
  { n: 2, id: "plausible-hallucinations", file: "lessons/0002-plausible-hallucinations.html", title: "The Peril of Plausible-Looking Hallucinations", topic: "Hallucinations", anim: "Generic" },
  { n: 3, id: "trusting-compilers-linters-tests", file: "lessons/0003-trusting-compilers-linters-tests.html", title: "Trusting the Compiler, Linter, and Tests Over the Agent", topic: "Deterministic Truth", anim: "Generic" },
  { n: 4, id: "sandboxing-and-execution-safety", file: "lessons/0004-sandboxing-and-execution-safety.html", title: "Sandboxing and Execution Safety: Guarding Against Malicious Code", topic: "Sandboxing", anim: "Generic" },
  { n: 5, id: "verifying-crypto-security", file: "lessons/0005-verifying-crypto-security.html", title: "Verifying Cryptography, Security, and Edge Cases", topic: "Security Verification", anim: "Generic" },
  { n: 6, id: "licensing-copyright-provenance", file: "lessons/0006-licensing-copyright-provenance.html", title: "Licensing, Copyright, and Provenance of Generated Snippets", topic: "IP & Licensing", anim: "Generic" },
  { n: 7, id: "developing-developer-intuition", file: "lessons/0007-developing-developer-intuition.html", title: "Developing Developer Intuition in the AI Era", topic: "Developer Intuition", anim: "Generic" },
  { n: 8, id: "the-accountability-principle", file: "lessons/0008-the-accountability-principle.html", title: "The Accountability Principle: You Own the Committed Code", topic: "Accountability", anim: "Generic" }
];

/* ============================================================
   When to Trust AI-Generated Code — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "trust", title: "Trust & Risk",
    terms: [
      { term: "Calibrated Trust", def: "Matching the amount of checking to how likely a change is to be wrong and how bad that would be.", lesson: 1, tags: ["governance","risk"] },
      { term: "Blast Radius", def: "How far the damage from a failure reaches: what money, data, access or users it touches.", lesson: 1, tags: ["architecture","risk"] },
      { term: "Plausible Hallucination", def: "Confident, well-formed output that is not backed by anything, such as an import of a package that does not exist.", lesson: 2, tags: ["ai","safety"] }
    ]
  },
  {
    id: "epistemology", title: "Epistemology & Authority",
    terms: [
      { term: "Hierarchy of Truth", def: "When a message about code and a check run on the code disagree, believe the check, and know which question it answered.", lesson: 3, tags: ["epistemology","testing"] },
      { term: "Model Sycophancy", def: "A model leaning towards what the user seems to want to hear, so its agreement is not a check.", lesson: 3, tags: ["ai","psychology"] },
      { term: "Constant-Time Comparison", def: "Comparing secrets so that the time taken does not depend on where they differ. In Python: hmac.compare_digest.", lesson: 5, tags: ["security","crypto"] }
    ]
  },
  {
    id: "security-ip", title: "Security & Licensing",
    terms: [
      { term: "Execution Sandbox", def: "A boundary, such as a container or virtual machine, that limits what a running program can reach. Its settings decide how strong it is.", lesson: 4, tags: ["security","sandboxing"] },
      { term: "Timing Attack", def: "Learning about a secret by measuring how long operations on it take.", lesson: 5, tags: ["security","crypto"] },
      { term: "Copyleft Taint", def: "Informal name for copyleft obligations arriving with copied code; under GPLv3 a conveyed modified work must be licensed as a whole under the GPL.", lesson: 6, tags: ["licensing","legal"] }
    ]
  },
  {
    id: "craft", title: "Craft & Responsibility",
    terms: [
      { term: "Developer Intuition", def: "A sense that something in code is off, built by predicting, finding out what happened and comparing.", lesson: 7, tags: ["craft","intuition"] },
      { term: "Accountability Principle", def: "The person who submits a change reviews it and answers for it, whoever or whatever wrote the text.", lesson: 8, tags: ["ethics","craft"] },
      { term: "Pilot in Command", def: "The picture of the developer as the one who decides what runs and what ships, while tools help.", lesson: 8, tags: ["culture","governance"] }
    ]
  }
];
