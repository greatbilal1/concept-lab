/* ============================================================
   Building Reliable AI Systems — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "three-pillars-ai-reliability", file: "lessons/0001-three-pillars-ai-reliability.html", title: "The Three Pillars of AI Reliability: Failure, Drift, and Non-Determinism", topic: "Three Pillars", anim: "Generic" },
  { n: 2, id: "idempotent-ai-workflows-deduplication", file: "lessons/0002-idempotent-ai-workflows-deduplication.html", title: "Designing Idempotent AI Workflows and Deduplication", topic: "Idempotency", anim: "Generic" },
  { n: 3, id: "circuit-breakers-graceful-degradation", file: "lessons/0003-circuit-breakers-graceful-degradation.html", title: "Circuit Breakers and Graceful Degradation", topic: "Resilience Patterns", anim: "Generic" },
  { n: 4, id: "model-drift-concept-drift-monitoring", file: "lessons/0004-model-drift-concept-drift-monitoring.html", title: "Model Drift and Concept Drift Monitoring in Production", topic: "Drift Monitoring", anim: "Generic" },
  { n: 5, id: "self-healing-automated-retry-strategies", file: "lessons/0005-self-healing-automated-retry-strategies.html", title: "Self-Healing and Automated Retry Strategies", topic: "Self-Healing", anim: "Generic" },
  { n: 6, id: "shadow-deployments-canary-testing", file: "lessons/0006-shadow-deployments-canary-testing.html", title: "Shadow Deployments and Canary Testing for AI", topic: "Canary Deployments", anim: "Generic" },
  { n: 7, id: "chaos-engineering-simulating-outages", file: "lessons/0007-chaos-engineering-simulating-outages.html", title: "Chaos Engineering for AI: Simulating Degradation and Outages", topic: "AI Chaos", anim: "Generic" },
  { n: 8, id: "engineering-five-nines-reliability", file: "lessons/0008-engineering-five-nines-reliability.html", title: "Engineering Five-Nines Reliability in Modern AI Systems", topic: "Five-Nines Synthesis", anim: "Generic" }
];

/* ============================================================
   Building Reliable AI Systems — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "reliability-foundations", title: "Pillars & Idempotency",
    terms: [
      { term: "AI Reliability", def: "Keeping a system that uses AI giving usable, correct enough answers when parts fail, inputs change and outputs vary.", lesson: 1, tags: ["reliability","systems"] },
      { term: "Drift", def: "A gradual change in behaviour or quality with no error to signal it.", lesson: 1, tags: ["failures","semantics"] },
      { term: "Idempotent Action", def: "An action that leaves the same result whether it is done once or several times.", lesson: 2, tags: ["idempotency","architecture"] }
    ]
  },
  {
    id: "resilience-degradation", title: "Resilience & Degradation",
    terms: [
      { term: "Graceful Degradation", def: "Doing less on purpose, such as serving a saved answer, instead of failing completely.", lesson: 3, tags: ["resilience","fallbacks"] },
      { term: "Degradation Pyramid", def: "This course's name for ordered fallback tiers: main model, second model, saved answer, plain unavailable message.", as: ["fallback"], lesson: 3, tags: ["architecture","pyramid"] },
      { term: "Jitter", def: "Random delay added to retries so that clients do not retry all at once.", lesson: 5, tags: ["retries","algorithms"] }
    ]
  },
  {
    id: "drift-release", title: "Drift & Safe Releases",
    terms: [
      { term: "Data Drift", def: "A change over time in the inputs a system receives.", lesson: 4, tags: ["monitoring","drift"] },
      { term: "Concept Drift", def: "A change over time in the relationship being modelled, so that an input now has a different right answer.", lesson: 4, tags: ["monitoring","drift"] },
      { term: "Shadow Deployment", def: "Copying live requests to a candidate whose replies are logged or discarded, never shown to users.", lesson: 6, tags: ["releases","devops"] }
    ]
  },
  {
    id: "chaos-fivenines", title: "Chaos & Five-Nines",
    terms: [
      { term: "Canary release", def: "Sending a change to a small share of traffic first and watching it.", lesson: 6, tags: ["releases","canary"] },
      { term: "Steady state", def: "The normal measured behaviour that a failure experiment tries to disturb.", lesson: 7, tags: ["chaos","testing"] },
      { term: "Error budget", def: "The amount of failure an objective still allows in a period.", lesson: 8, tags: ["sla","availability"] }
    ]
  }
];
