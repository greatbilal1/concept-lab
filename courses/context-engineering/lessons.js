/* ============================================================
   Context Engineering — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "context-window-as-budget", file: "lessons/0001-context-window-as-budget.html", title: "The Context Window as a Scarcity Budget", topic: "Context Budget", anim: "Generic" },
  { n: 2, id: "lost-in-the-middle", file: "lessons/0002-lost-in-the-middle.html", title: "The Lost in the Middle Phenomenon", topic: "Attention Bias", anim: "Generic" },
  { n: 3, id: "pruning-summarization-compaction", file: "lessons/0003-pruning-summarization-compaction.html", title: "Context Pruning, Summarization, and Compaction", topic: "Context Reduction", anim: "Generic" },
  { n: 4, id: "selecting-the-right-files", file: "lessons/0004-selecting-the-right-files.html", title: "Selecting the Right Files for the Task", topic: "Working Set", anim: "Generic" },
  { n: 5, id: "token-economics-signal-noise", file: "lessons/0005-token-economics-signal-noise.html", title: "Token Economics: Signal-to-Noise Ratio", topic: "Token Economics", anim: "Generic" },
  { n: 6, id: "dynamic-context-assembly", file: "lessons/0006-dynamic-context-assembly.html", title: "Dynamic Context Assembly", topic: "Context Retrieval", anim: "Generic" },
  { n: 7, id: "prompt-caching-prefix-optimization", file: "lessons/0007-prompt-caching-prefix-optimization.html", title: "Prompt Caching and Prefix Optimization", topic: "Caching Optimization", anim: "Generic" },
  { n: 8, id: "measuring-context-quality", file: "lessons/0008-measuring-context-quality.html", title: "Measuring Context Quality and Drift", topic: "Context Metrics", anim: "Generic" }
];

/* ============================================================
   Context Engineering — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "budget", title: "Budget & Economics",
    terms: [
      { term: "Context Window", def: "All the text a model can reference while generating a response, including the response itself, measured in tokens with a per-model maximum.", lesson: 1, tags: ["ai","context"] },
      { term: "Token Economics", def: "The cost, speed and accuracy trade-offs of each token you send, including history that is resent on later turns.", lesson: 5, tags: ["ai","economics"] },
      { term: "Signal-to-Noise Ratio", def: "Tokens that could change the answer for this task compared with those that could not. You label the pieces yourself.", lesson: 1, tags: ["ai","quality"] }
    ]
  },
  {
    id: "attention", title: "Attention Dynamics",
    terms: [
      { term: "Lost in the Middle", def: "The finding by Liu et al. (2023) that tested models often used information at the start or end of a long input better than in the middle.", lesson: 2, tags: ["ai","attention"] },
      { term: "Sandwich Pattern", def: "Repeating a key rule before and after long material. Worth trying and measuring, not a guarantee.", lesson: 2, tags: ["ai","patterns"] },
      { term: "Attention Dilution", def: "The idea that extra tokens draw down a model's limited attention, so important text may be used less well.", lesson: 1, tags: ["ai","transformers"] }
    ]
  },
  {
    id: "reduction", title: "Reduction & Caching",
    terms: [
      { term: "AST Pruning", def: "Using a syntax tree to keep signatures and docstrings and drop function bodies, as a reading copy for the model.", lesson: 3, tags: ["context","tooling"] },
      { term: "Prompt Caching", def: "Reusing a provider's processing of an identical prompt prefix, which changes the price of those tokens but not the space they take.", lesson: 7, tags: ["ai","caching"] },
      { term: "Working Set", def: "The files a task needs right now, often the code to change, its contract and its test.", lesson: 4, tags: ["context","workflow"] }
    ]
  },
  {
    id: "retrieval", title: "Assembly & Evaluation",
    terms: [
      { term: "Dynamic Context Assembly", def: "Building the input for each request from the current task, up front, just in time, or both.", lesson: 6, tags: ["ai","retrieval"] },
      { term: "Context Precision", def: "Of the material retrieved, the share that was needed. Some tools also weigh the ranking.", lesson: 8, tags: ["ai","metrics"] },
      { term: "Context Recall", def: "Of the material needed, the share that was retrieved.", lesson: 8, tags: ["ai","metrics"] }
    ]
  }
];
