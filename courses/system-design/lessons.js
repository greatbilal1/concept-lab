/* ============================================================
   System Design: From Idea to Production — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-system-design-framework-scale-estimation", file: "lessons/0001-the-system-design-framework-scale-estimation.html", title: "The System Design Framework: Requirements, Scale, and Estimation", topic: "System Design Framework", anim: "Generic" },
  { n: 2, id: "high-level-architecture-gateways-stateless", file: "lessons/0002-high-level-architecture-gateways-stateless.html", title: "High-Level Architecture: API Gateways, Load Balancers, and Stateless Services", topic: "High-Level Blueprint", anim: "Generic" },
  { n: 3, id: "storage-tier-sql-nosql-sharding", file: "lessons/0003-storage-tier-sql-nosql-sharding.html", title: "The Storage Tier: Relational, NoSQL, and Sharded Databases", topic: "Storage Tier", anim: "Generic" },
  { n: 4, id: "caching-strategies-invalidation-patterns", file: "lessons/0004-caching-strategies-invalidation-patterns.html", title: "Caching Strategies: Read-Through, Write-Behind, and Cache Invalidation", topic: "Caching Strategies", anim: "Generic" },
  { n: 5, id: "asynchronous-messaging-queues-kafka", file: "lessons/0005-asynchronous-messaging-queues-kafka.html", title: "Asynchronous Messaging: Message Queues, Pub/Sub, and Event Streams (Kafka)", topic: "Messaging & Streams", anim: "Generic" },
  { n: 6, id: "resilient-communication-circuit-breakers-bulkheads", file: "lessons/0006-resilient-communication-circuit-breakers-bulkheads.html", title: "Resilient Communication: Circuit Breakers, Bulkheads, and Backpressure", topic: "Resilient Communication", anim: "Generic" },
  { n: 7, id: "monitoring-slos-incident-response", file: "lessons/0007-monitoring-slos-incident-response.html", title: "Monitoring, SLOs, and Incident Response in Production", topic: "SLOs & Incident Response", anim: "Generic" },
  { n: 8, id: "designing-planetary-scale-system-end-to-end", file: "lessons/0008-designing-planetary-scale-system-end-to-end.html", title: "Designing a Planetary-Scale Distributed System End-to-End", topic: "Planetary System Design", anim: "Generic" }
];

/* ============================================================
   System Design: From Idea to Production — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "framework-scale", title: "Framework & Scale",
    terms: [
      { term: "System Design", def: "Deciding, from stated requirements and limits, what parts a system has and how they work together.", lesson: 1, tags: ["design","architecture"] },
      { term: "Back-of-the-Envelope Math", def: "A rough estimate from written assumptions, good enough to compare design choices.", as: ["estimate"], lesson: 1, tags: ["estimation","math"] },
      { term: "Non-Functional Requirements", def: "How well the system must do its job, such as latency or availability, stated so it can be measured.", lesson: 1, tags: ["requirements","sla"] }
    ]
  },
  {
    id: "infrastructure-storage", title: "Infrastructure & Storage",
    terms: [
      { term: "Stateless Architecture", def: "App servers keep nothing between requests that another copy would need, so any copy can answer.", as: ["stateless"], lesson: 2, tags: ["scaling","stateless"] },
      { term: "Database Sharding", def: "Splitting rows across several database machines, chosen by a shard key.", as: ["Sharding"], lesson: 3, tags: ["databases","sharding"] },
      { term: "Hot Shard", def: "One partition receiving a disproportionate share of the load.", as: ["hot partition"], lesson: 3, tags: ["databases","pitfalls"] }
    ]
  },
  {
    id: "caching-messaging", title: "Caching & Messaging",
    terms: [
      { term: "Cache-Aside", def: "Read the cache, on a miss load the database and store a copy; on update write the database, then delete the copy.", lesson: 4, tags: ["caching","patterns"] },
      { term: "Apache Kafka", def: "An event platform where events are appended to partitioned topics and kept for a set time after being read.", lesson: 5, tags: ["messaging","kafka"] },
      { term: "Circuit breaker", def: "A wrapper that stops calling a failing service for a while.", lesson: 6, tags: ["resilience","patterns"] }
    ]
  },
  {
    id: "sre-synthesis", title: "Operations & Decisions",
    terms: [
      { term: "Service Level Objective", def: "A target for a measured indicator, such as 99.9% of redirects succeeding over 30 days.", lesson: 7, tags: ["sre","metrics"] },
      { term: "Error Budget", def: "The failures the objective allows: 100% minus the target.", lesson: 7, tags: ["sre","governance"] },
      { term: "Architecture Decision Record", def: "A short note of context, options, decision and trade-offs, replaced by a new record when the decision changes.", lesson: 8, tags: ["architecture","decisions"] }
    ]
  }
];
