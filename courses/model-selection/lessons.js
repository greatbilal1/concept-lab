/* ============================================================
   Model Selection & Trade-offs — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "multi-model-landscape-tiers", file: "lessons/0001-multi-model-landscape-tiers.html", title: "The Multi-Model Landscape: Frontier vs Mid-Tier vs Small", topic: "Model Landscape", anim: "Generic" },
  { n: 2, id: "benchmarks-vs-real-world", file: "lessons/0002-benchmarks-vs-real-world.html", title: "Capability Benchmarks: MMLU, HumanEval, SWE-bench vs Real World", topic: "Benchmarks", anim: "Generic" },
  { n: 3, id: "latency-vs-intelligence-tradeoffs", file: "lessons/0003-latency-vs-intelligence-tradeoffs.html", title: "Latency vs Intelligence: Time-to-First-Token and Throughput", topic: "Latency Trade-offs", anim: "Generic" },
  { n: 4, id: "cost-modeling-tokens-batch-api", file: "lessons/0004-cost-modeling-tokens-batch-api.html", title: "Cost Modeling: Input Tokens, Output Tokens, and Batch API", topic: "Cost Modeling", anim: "Generic" },
  { n: 5, id: "open-weights-vs-proprietary-apis", file: "lessons/0005-open-weights-vs-proprietary-apis.html", title: "Open Weights vs Proprietary APIs", topic: "Open vs Closed", anim: "Generic" },
  { n: 6, id: "licensing-tradeoffs-open-models", file: "lessons/0006-licensing-tradeoffs-open-models.html", title: "Licensing Trade-offs: Apache 2.0 vs Llama Community", topic: "Model Licenses", anim: "Generic" },
  { n: 7, id: "specialized-vs-generalist-models", file: "lessons/0007-specialized-vs-generalist-models.html", title: "Specialized vs Generalist Models", topic: "Specialization", anim: "Generic" },
  { n: 8, id: "building-model-matrix-stack", file: "lessons/0008-building-model-matrix-stack.html", title: "Building a Model Matrix for Your Engineering Stack", topic: "Model Matrix", anim: "Generic" }
];

/* ============================================================
   Model Selection & Trade-offs — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "tiers", title: "Tiers & Landscape",
    terms: [
      { term: "Frontier Model", def: "A vendor's most capable tier at a given time. A loose label, not a standard.", as: ["capabilities","tiers"], lesson: 1, tags: ["models","landscape"] },
      { term: "Mid-Tier Workhorse", def: "A model between the largest and smallest, used for everyday work where it passes your tests.", as: ["tier"], lesson: 1, tags: ["models","efficiency"] },
      { term: "Model Cascading", def: "Sending a request to a cheaper model first and to a stronger one only when a check rejects the first answer.", as: ["cascade"], lesson: 1, tags: ["routing","architecture"] }
    ]
  },
  {
    id: "benchmarks", title: "Benchmarks & Evaluation",
    terms: [
      { term: "SWE-bench", def: "A benchmark of real GitHub issues from Python repositories that a model must resolve by editing the code.", lesson: 2, tags: ["benchmarks","coding"] },
      { term: "Benchmark Contamination", def: "Test problems, or close rephrasings, appearing in training data and inflating scores.", as: ["contamination"], lesson: 2, tags: ["evals","pitfalls"] },
      { term: "MMLU", def: "Massive Multitask Language Understanding: multiple-choice questions across 57 subjects.", lesson: 2, tags: ["benchmarks","evals"] }
    ]
  },
  {
    id: "economics", title: "Economics & Latency",
    terms: [
      { term: "Blended Token Cost", def: "The combined price of one request from its input and output tokens, which are priced separately.", as: ["per request"], lesson: 4, tags: ["economics","pricing"] },
      { term: "Batch API", def: "Asynchronous processing of many requests. Anthropic's charges 50% less and expires batches not finished in 24 hours (December 2026).", lesson: 4, tags: ["api","pricing"] },
      { term: "Time to First Token", def: "The time from sending a prompt until the first token of the answer is generated.", lesson: 3, tags: ["latency"] }
    ]
  },
  {
    id: "governance", title: "Licensing & Governance",
    terms: [
      { term: "Open Weights", def: "Published model parameters you can run yourself. Usually without the training data or code.", lesson: 5, tags: ["licensing","open-source"] },
      { term: "Llama Community License", def: "Meta's licence for Llama models, with duties such as attribution and a separate licence above 700 million monthly users (Llama 4).", as: ["Community License"], lesson: 6, tags: ["licensing","legal"] },
      { term: "Model Matrix", def: "A table giving each feature a model, a tested fallback, pass conditions and an owner.", lesson: 8, tags: ["architecture","governance"] }
    ]
  }
];
