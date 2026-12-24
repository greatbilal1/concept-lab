/* ============================================================
   Tokens, Context Windows & Context Limits — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "characters-words-tokens", file: "lessons/0001-characters-words-tokens.html", title: "Characters vs Words vs Tokens: How BPE Slices Text", topic: "Token Mechanics", anim: "Generic" },
  { n: 2, id: "token-costs-pricing-speeds", file: "lessons/0002-token-costs-pricing-speeds.html", title: "Token Costs, Pricing, and Token-Per-Second Speeds", topic: "Token Economics", anim: "Generic" },
  { n: 3, id: "context-window-evolution", file: "lessons/0003-context-window-evolution.html", title: "The Context Window: 4k, 32k, 128k, 1M+ Tokens", topic: "Context Limits", anim: "Generic" },
  { n: 4, id: "quadratic-attention-flashattention", file: "lessons/0004-quadratic-attention-flashattention.html", title: "Quadratic Attention Cost vs FlashAttention and Sliding Windows", topic: "Attention Optimization", anim: "Generic" },
  { n: 5, id: "needle-in-a-haystack-degradation", file: "lessons/0005-needle-in-a-haystack-degradation.html", title: "Needle-in-a-Haystack: Retrieval Degradation in Long Contexts", topic: "NIAH Testing", anim: "Generic" },
  { n: 6, id: "context-eviction-rolling-windows", file: "lessons/0006-context-eviction-rolling-windows.html", title: "Context Eviction and Rolling Windows in Chat Apps", topic: "Eviction Strategies", anim: "Generic" },
  { n: 7, id: "handling-prompt-truncation-gracefully", file: "lessons/0007-handling-prompt-truncation-gracefully.html", title: "Handling Prompt Truncation Gracefully", topic: "Truncation Hygiene", anim: "Generic" },
  { n: 8, id: "designing-around-context-limits", file: "lessons/0008-designing-around-context-limits.html", title: "Designing Architectures Around Context Limits", topic: "Architecture Design", anim: "Generic" }
];

/* ============================================================
   Tokens, Context Windows & Context Limits — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "tokens", title: "Tokens & Pricing",
    terms: [
      { term: "Token", def: "A piece of text a model works with: a word, part of a word, a character or a byte. How much text one covers depends on the model and language.", lesson: 1, tags: ["tokens","nlp"] },
      { term: "Pre-Fill Phase", def: "The stage where the model processes the input prompt before it produces the first output token.", as: ["input tokens"], lesson: 2, tags: ["inference","gpu"] },
      { term: "Decoding Phase", def: "The stage where the model writes its output, one token after another.", as: ["output tokens"], lesson: 2, tags: ["inference","decoding"] }
    ]
  },
  {
    id: "latency", title: "Latency & Complexity",
    terms: [
      { term: "Time-to-First-Token", def: "The time from sending a prompt until the first piece of output appears.", as: ["first token"], lesson: 2, tags: ["latency","metrics"] },
      { term: "Tokens-Per-Second", def: "How many output tokens arrive each second once writing has started.", as: ["tokens per second"], lesson: 2, tags: ["performance","metrics"] },
      { term: "Quadratic Attention", def: "Full self-attention, whose time and memory grow with the square of the sequence length: double the length, about four times the work.", lesson: 4, tags: ["math","complexity"] }
    ]
  },
  {
    id: "optimization", title: "Optimization & Evaluation",
    terms: [
      { term: "FlashAttention", def: "An exact attention algorithm that splits the work into tiles to cut reads and writes between large GPU memory and fast on-chip memory.", lesson: 4, tags: ["hardware","cuda"] },
      { term: "Needle-in-a-Haystack", def: "A test that plants a known fact at chosen depths in long filler text and checks whether the model can retrieve it.", lesson: 5, tags: ["benchmarks","evals"] },
      { term: "Sliding Window Attention", def: "Attention limited to nearby tokens, so work grows in a straight line with length. Distant tokens are not seen directly.", lesson: 4, tags: ["transformers","efficiency"] }
    ]
  },
  {
    id: "architecture", title: "Memory & Architecture",
    terms: [
      { term: "Summarization Buffer", def: "A running summary of evicted turns, sent ahead of the recent turns.", as: ["summary buffer"], lesson: 6, tags: ["context","memory"] },
      { term: "Output Reserve", def: "Room deliberately left in the context window for the reply.", lesson: 7, tags: ["context","budget"] },
      { term: "Map-Reduce Summarization", def: "Processing chunks separately (map), then combining the partial results (reduce).", as: ["map-reduce","reduce"], lesson: 8, tags: ["architecture","scale"] }
    ]
  }
];
