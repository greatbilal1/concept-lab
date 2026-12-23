/* ============================================================
   AI Cost & Latency Engineering — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "token-economics-cost-latency-tradeoffs", file: "lessons/0001-token-economics-cost-latency-tradeoffs.html", title: "The Economics of Tokens: Cost vs Latency Trade-Offs", topic: "Token Economics", anim: "Generic" },
  { n: 2, id: "prompt-caching-kv-cache-reuse", file: "lessons/0002-prompt-caching-kv-cache-reuse.html", title: "Prompt Caching Architecture: KV-Cache Reuse", topic: "Prompt Caching", anim: "Generic" },
  { n: 3, id: "semantic-caching-vector-databases", file: "lessons/0003-semantic-caching-vector-databases.html", title: "Semantic Caching with Vector Databases (GPTCache)", topic: "Semantic Caching", anim: "Generic" },
  { n: 4, id: "speculative-decoding-drafter-models", file: "lessons/0004-speculative-decoding-drafter-models.html", title: "Speculative Decoding and Small Drafter Models", topic: "Speculative Decoding", anim: "Generic" },
  { n: 5, id: "streaming-architectures-optimistic-ui", file: "lessons/0005-streaming-architectures-optimistic-ui.html", title: "Streaming Architectures and Optimistic UI Rendering", topic: "Streaming UX", anim: "Generic" },
  { n: 6, id: "request-batching-vllm-serving", file: "lessons/0006-request-batching-vllm-serving.html", title: "Request Batching and High-Throughput Serving (vLLM)", topic: "High-Throughput Serving", anim: "Generic" },
  { n: 7, id: "dynamic-token-budgets-model-cascades", file: "lessons/0007-dynamic-token-budgets-model-cascades.html", title: "Dynamic Token Budgets and Model Cascades", topic: "Token Cascades", anim: "Generic" },
  { n: 8, id: "engineering-low-latency-cost-pipeline", file: "lessons/0008-engineering-low-latency-cost-pipeline.html", title: "Engineering a Low-Latency, Cost-Optimized AI Pipeline", topic: "Pipeline Synthesis", anim: "Generic" }
];

/* ============================================================
   AI Cost & Latency Engineering — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "inference-regimes", title: "Inference & Caching",
    terms: [
      { term: "Pre-Fill Phase", def: "The stage where the model reads the whole prompt, many tokens at once, before writing anything.", lesson: 1, tags: ["inference","gpu"] },
      { term: "Decoding Phase", def: "The stage where the model writes the reply, one token per step, each depending on the ones before.", lesson: 1, tags: ["inference","decoding"] },
      { term: "Prompt Caching", def: "Reusing the work done on an identical start of an earlier prompt. It stops at the first difference.", lesson: 2, tags: ["caching","tokens"] }
    ]
  },
  {
    id: "caches-decoding", title: "Semantic & Speculative",
    terms: [
      { term: "Semantic Cache", def: "A cache that returns a stored answer when a new question is close enough in meaning, judged by comparing embeddings. It can return a wrong answer.", lesson: 3, tags: ["caching","embeddings"] },
      { term: "Speculative Decoding", def: "A small model drafts several tokens and the large model checks them in one pass, keeping the ones it accepts.", lesson: 4, tags: ["decoding","speedup"] },
      { term: "Time-to-First-Token", def: "The time from sending a request until the first piece of the reply arrives.", lesson: 5, tags: ["metrics","latency"] }
    ]
  },
  {
    id: "streaming-serving", title: "Streaming & Serving",
    terms: [
      { term: "Server-Sent Events", def: "A way for a server to send named text events to a client over one long HTTP response.", lesson: 5, tags: ["protocols","streaming"] },
      { term: "PagedAttention", def: "A method that stores the KV cache in small blocks that need not sit together, to waste less memory. vLLM is built on it.", lesson: 6, tags: ["vllm","memory"] },
      { term: "Continuous Batching", def: "Scheduling at every model step, so a waiting request takes a slot as soon as another finishes.", lesson: 6, tags: ["serving","vllm"] }
    ]
  },
  {
    id: "cascades", title: "Cascades & Economics",
    terms: [
      { term: "Model Cascade", def: "Trying a cheaper model first and passing the request to a stronger one when a check fails.", lesson: 7, tags: ["routing","cascades"] },
      { term: "Dynamic Token Budget", def: "Choosing an output limit for each kind of task. The limit caps the reply; you pay for tokens actually written.", lesson: 7, tags: ["economics","optimization"] },
      { term: "Typewriter Smoothing", def: "Holding back streamed text briefly so that uneven bursts appear at a steady pace.", lesson: 5, tags: ["ux","frontend"] }
    ]
  }
];
