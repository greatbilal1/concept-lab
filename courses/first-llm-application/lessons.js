/* ============================================================
   Building Your First LLM Application — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "anatomy-of-an-llm-app", file: "lessons/0001-anatomy-of-an-llm-app.html", title: "Anatomy of an LLM Application", topic: "Architecture", anim: "Generic" },
  { n: 2, id: "sdk-setup-and-secure-api-keys", file: "lessons/0002-sdk-setup-and-secure-api-keys.html", title: "Setting Up the SDK and API Keys Securely", topic: "Security & Config", anim: "Generic" },
  { n: 3, id: "system-prompt-and-user-messages", file: "lessons/0003-system-prompt-and-user-messages.html", title: "Crafting the System Prompt and User Message", topic: "Message Roles", anim: "Generic" },
  { n: 4, id: "streaming-responses-sse", file: "lessons/0004-streaming-responses-sse.html", title: "Streaming Responses for Fast User Experience (SSE)", topic: "Streaming", anim: "Generic" },
  { n: 5, id: "error-handling-rate-limits-timeouts", file: "lessons/0005-error-handling-rate-limits-timeouts.html", title: "Error Handling: Rate Limits, Timeouts, and API Outages", topic: "Error Handling", anim: "Generic" },
  { n: 6, id: "sanitizing-validating-responses", file: "lessons/0006-sanitizing-validating-responses.html", title: "Sanitizing and Validating Model Responses", topic: "Validation", anim: "Generic" },
  { n: 7, id: "logging-cost-tracking-auditing", file: "lessons/0007-logging-cost-tracking-auditing.html", title: "Logging, Cost Tracking, and Usage Auditing", topic: "Observability", anim: "Generic" },
  { n: 8, id: "shipping-production-endpoint", file: "lessons/0008-shipping-production-endpoint.html", title: "Shipping a Production-Ready Node/Python Endpoint", topic: "Production Deployment", anim: "Generic" }
];

/* ============================================================
   Building Your First LLM Application — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "architecture", title: "Architecture & Roles",
    terms: [
      { term: "Stateless", def: "The server keeps no memory between requests, so each request carries what is needed.", lesson: 1, tags: ["architecture","llms"] },
      { term: "System Prompt", def: "Text in the top-level system field that applies to the whole conversation, such as the role, facts and rules.", lesson: 3, tags: ["prompting","roles"] },
      { term: "Client Singleton", def: "One SDK client created at startup and used for every request, so settings such as timeouts live in one place.", as: ["one client"], lesson: 2, tags: ["networking","patterns"] }
    ]
  },
  {
    id: "streaming", title: "Streaming & Transport",
    terms: [
      { term: "Server-Sent Events", def: "A format for sending a stream of events over HTTP, each ended by a blank line, with content type text/event-stream.", lesson: 4, tags: ["streaming","http"] },
      { term: "Time-to-First-Token", def: "The time from sending a request until the first piece of the reply arrives.", as: ["first words"], lesson: 4, tags: ["latency","ux"] },
      { term: "Token Delta", def: "A small piece of the reply carried by one content_block_delta event.", as: ["delta"], lesson: 4, tags: ["streaming","tokens"] }
    ]
  },
  {
    id: "resilience", title: "Resilience & Security",
    terms: [
      { term: "Exponential Backoff", def: "Waiting longer after each failed attempt, usually doubling, with a maximum.", lesson: 5, tags: ["resilience","algorithms"] },
      { term: "Jitter", def: "A small random amount added to a retry wait so that many clients do not retry at the same moment.", lesson: 5, tags: ["networking","resilience"] },
      { term: "Output Sanitization", def: "Treating model text as untrusted: validating it and encoding it for where it goes, such as HTML escaping or SQL parameters.", as: ["sanitise","escape"], lesson: 6, tags: ["security","validation"] }
    ]
  },
  {
    id: "operations", title: "Operations & Economics",
    terms: [
      { term: "Quota", def: "A limit on how much one user may use in a period.", lesson: 7, tags: ["economics","saas"] },
      { term: "LLM Observability", def: "Recording each model call, such as tokens, cost, outcome and request ID, so you can see what happened.", as: ["log"], lesson: 7, tags: ["mlops","monitoring"] },
      { term: "Unit Economics", def: "What one request costs you, compared with what it earns or saves.", as: ["cost tracking"], lesson: 7, tags: ["business","finance"] }
    ]
  }
];
