/* ============================================================
   Inference, Temperature & Sampling — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "logits-and-softmax-probabilities", file: "lessons/0001-logits-and-softmax-probabilities.html", title: "The Logits Vector and Softmax Probabilities", topic: "Logits & Softmax", anim: "Generic" },
  { n: 2, id: "greedy-decoding-argmax", file: "lessons/0002-greedy-decoding-argmax.html", title: "Greedy Decoding (Argmax): Deterministic but Repetitive", topic: "Greedy Decoding", anim: "Generic" },
  { n: 3, id: "temperature-controlling-sharpness", file: "lessons/0003-temperature-controlling-sharpness.html", title: "Temperature: Controlling Sharpness of the Distribution", topic: "Temperature", anim: "Generic" },
  { n: 4, id: "top-k-sampling", file: "lessons/0004-top-k-sampling.html", title: "Top-K Sampling: Limiting to the Top K Candidates", topic: "Top-K", anim: "Generic" },
  { n: 5, id: "top-p-nucleus-sampling", file: "lessons/0005-top-p-nucleus-sampling.html", title: "Top-P (Nucleus) Sampling: Dynamic Cumulative Probability", topic: "Top-P Nucleus", anim: "Generic" },
  { n: 6, id: "frequency-and-presence-penalties", file: "lessons/0006-frequency-and-presence-penalties.html", title: "Frequency and Presence Penalties: Reducing Repetition", topic: "Penalties", anim: "Generic" },
  { n: 7, id: "random-seeds-and-reproducibility", file: "lessons/0007-random-seeds-and-reproducibility.html", title: "Random Seeds and Reproducibility in LLM Inference", topic: "Seeds & Testing", anim: "Generic" },
  { n: 8, id: "choosing-sampling-parameters-tasks", file: "lessons/0008-choosing-sampling-parameters-tasks.html", title: "Choosing Sampling Parameters for Code vs Creative Tasks", topic: "Sampling Recipes", anim: "Generic" }
];

/* ============================================================
   Inference, Temperature & Sampling — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "logits-math", title: "Logits & Softmax",
    terms: [
      { term: "Logits", def: "The raw scores a model gives, one for each token in its vocabulary, before they are turned into probabilities.", lesson: 1, tags: ["inference","math"] },
      { term: "Softmax Function", def: "Takes e to the power of each score and divides by the total, giving positive numbers that add up to 1.", lesson: 1, tags: ["math","probabilities"] },
      { term: "Greedy Decoding", def: "Always choosing the highest scoring token. No random draw is made.", lesson: 2, tags: ["sampling","decoding"] }
    ]
  },
  {
    id: "temperature-tail", title: "Temperature & Truncation",
    terms: [
      { term: "Temperature", def: "A number the logits are divided by before softmax. Below 1 sharpens the distribution, above 1 flattens it.", lesson: 3, tags: ["sampling","temperature"] },
      { term: "Top-K Sampling", def: "Keeping only the K highest scoring tokens, rescaling their probabilities and drawing from them.", lesson: 4, tags: ["sampling","top-k"] },
      { term: "Top-P (Nucleus)", def: "Keeping the smallest set of top tokens whose probabilities add up to at least P.", lesson: 5, tags: ["sampling","top-p"] }
    ]
  },
  {
    id: "penalties", title: "Penalties & Control",
    terms: [
      { term: "Frequency Penalty", def: "An amount subtracted from a token's score once for every time it has already appeared.", lesson: 6, tags: ["sampling","penalties"] },
      { term: "Presence Penalty", def: "A flat amount subtracted from the score of any token that has appeared at least once.", lesson: 6, tags: ["sampling","penalties"] },
      { term: "Logit Bias", def: "A number you choose, added to the score of particular token IDs to favour or suppress them.", lesson: 6, tags: ["sampling","control"] }
    ]
  },
  {
    id: "reproducibility", title: "Reproducibility & Production",
    terms: [
      { term: "Random Seed", def: "The starting number of a pseudo-random generator. The same seed gives the same sequence in the same setup.", lesson: 7, tags: ["testing","reproducibility"] },
      { term: "System Fingerprint", def: "A field in some OpenAI responses that identifies the backend setup. If it changes, outputs may change.", as: ["seed"], lesson: 7, tags: ["infrastructure","metrics"] },
      { term: "Max Tokens", def: "A limit on how many tokens a reply may have. A reply that reaches it can be cut off.", lesson: 8, tags: ["api","budget"] }
    ]
  }
];
