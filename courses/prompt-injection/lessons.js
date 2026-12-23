/* ============================================================
   Prompt Injection & AI Security — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "prompt-injection-anatomy-direct-indirect", file: "lessons/0001-prompt-injection-anatomy-direct-indirect.html", title: "The Prompt Injection Anatomy: Direct vs Indirect Injection", topic: "Injection Anatomy", anim: "Generic" },
  { n: 2, id: "indirect-prompt-injection-vectors", file: "lessons/0002-indirect-prompt-injection-vectors.html", title: "Indirect Prompt Injection: Web Scraping, PDFs, and Poisoned Data", topic: "Indirect Vectors", anim: "Generic" },
  { n: 3, id: "data-exfiltration-markdown-tools", file: "lessons/0003-data-exfiltration-markdown-tools.html", title: "Data Exfiltration via Markdown Images and Tool Calls", topic: "Data Exfiltration", anim: "Generic" },
  { n: 4, id: "prompt-leaking-system-extraction", file: "lessons/0004-prompt-leaking-system-extraction.html", title: "Prompt Leaking and System Extraction Attacks", topic: "Prompt Leaking", anim: "Generic" },
  { n: 5, id: "structural-delimiters-xml-tags", file: "lessons/0005-structural-delimiters-xml-tags.html", title: "Structural Delimiters, XML Tags, and Instruction Separation", topic: "Instruction Separation", anim: "Generic" },
  { n: 6, id: "pre-and-post-prompt-detection-classifiers", file: "lessons/0006-pre-and-post-prompt-detection-classifiers.html", title: "Pre-Prompt and Post-Prompt Detection Classifiers", topic: "Safety Classifiers", anim: "Generic" },
  { n: 7, id: "dual-llm-controller-reader-architecture", file: "lessons/0007-dual-llm-controller-reader-architecture.html", title: "Dual-LLM Architectures: Decoupled Controller and Reader", topic: "Dual-LLM", anim: "Generic" },
  { n: 8, id: "red-teaming-and-hardening-ai-app", file: "lessons/0008-red-teaming-and-hardening-ai-app.html", title: "Red Teaming and Hardening an AI Application Against Injection", topic: "AI Hardening", anim: "Generic" }
];

/* ============================================================
   Prompt Injection & AI Security — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "injection-types", title: "Injection & Exfiltration",
    terms: [
      { term: "Prompt Injection", def: "Input that changes a model's behaviour or output in unintended ways. It can be typed by the user or arrive inside content the app reads.", lesson: 1, tags: ["security","injection"] },
      { term: "Indirect Prompt Injection", def: "Injection carried by outside content, such as a web page, file or email, that the app feeds to the model.", lesson: 2, tags: ["vectors","indirect"] },
      { term: "Markdown Image Exfiltration", def: "Leaking data by getting the model to write an image address containing it, which the browser then requests when it draws the reply.", lesson: 3, tags: ["exfiltration","markdown"] }
    ]
  },
  {
    id: "extraction-delimiters", title: "Extraction & Delimiters",
    terms: [
      { term: "Prompt Leaking", def: "Getting a model to reveal the instructions it was given. Treat a system prompt as readable.", lesson: 4, tags: ["attacks","leaking"] },
      { term: "Nonce Delimiters", def: "Boundary tags with a fresh random part, so a sender cannot write the matching close in advance. The model may still follow text inside them.", lesson: 5, tags: ["defense","delimiters"] },
      { term: "Tag Breakout", def: "Untrusted text writes a closing boundary so that what follows appears to be outside it.", lesson: 5, tags: ["attacks","breakout"] }
    ]
  },
  {
    id: "classifiers-architecture", title: "Classifiers & Dual-LLM",
    terms: [
      { term: "Dual-LLM Architecture", def: "A split design: a quarantined model without tools reads untrusted text, a privileged model that never sees it calls tools, and ordinary code passes data between them.", lesson: 7, tags: ["architecture","dualllm"] },
      { term: "Pre-Prompt Classifier", def: "A detector that screens text before it reaches the model. It can miss attacks and can block honest messages.", lesson: 6, tags: ["defense","classifiers"] },
      { term: "GCG Attack", def: "Greedy Coordinate Gradient: an automated search for text suffixes that make aligned models drop their refusals (Zou et al., 2023).", lesson: 6, tags: ["research","gcg"] }
    ]
  },
  {
    id: "redteaming", title: "Red Teaming & Auditing",
    terms: [
      { term: "AI Red Teaming", def: "Attacking your own system, with permission, to find weaknesses and fix them.", lesson: 8, tags: ["operations","redteam"] },
      { term: "PyRIT", def: "Python Risk Identification Tool: Microsoft's open-source toolkit for finding risks in generative AI systems.", lesson: 8, tags: ["tools","redteam"] },
      { term: "Garak", def: "NVIDIA's open-source scanner that probes language models for failures such as prompt injection and data leakage.", lesson: 8, tags: ["tools","scanners"] }
    ]
  }
];
