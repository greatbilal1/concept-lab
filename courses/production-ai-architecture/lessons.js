/* ============================================================
   Production AI Architecture — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "anatomy-production-ai-platform", file: "lessons/0001-anatomy-production-ai-platform.html", title: "The Anatomy of a Production AI Platform", topic: "Platform Anatomy", anim: "Generic" },
  { n: 2, id: "async-job-queues-decoupled-processing", file: "lessons/0002-async-job-queues-decoupled-processing.html", title: "Async Job Queues and Decoupled Processing (Celery, BullMQ)", topic: "Job Queues", anim: "Generic" },
  { n: 3, id: "real-time-stateful-streaming-sse-websockets", file: "lessons/0003-real-time-stateful-streaming-sse-websockets.html", title: "Real-Time Stateful Streaming with WebSockets and SSE", topic: "Streaming Architecture", anim: "Generic" },
  { n: 4, id: "distributed-context-session-storage", file: "lessons/0004-distributed-context-session-storage.html", title: "Distributed Context and Session Storage (Redis, PostgreSQL)", topic: "Session Storage", anim: "Generic" },
  { n: 5, id: "rate-limiting-throttling-fair-share", file: "lessons/0005-rate-limiting-throttling-fair-share.html", title: "Rate Limiting, Throttling, and Fair-Share Scheduling", topic: "Rate Limiting", anim: "Generic" },
  { n: 6, id: "multi-tenant-isolation-data-partitioning", file: "lessons/0006-multi-tenant-isolation-data-partitioning.html", title: "Multi-Tenant Isolation and Data Partitioning", topic: "Tenant Isolation", anim: "Generic" },
  { n: 7, id: "deployment-topology-hybrid-private-edge", file: "lessons/0007-deployment-topology-hybrid-private-edge.html", title: "Deployment Topology: Hybrid Cloud, Private Endpoints, and Edge", topic: "Deployment Topology", anim: "Generic" },
  { n: 8, id: "architecting-enterprise-ai-service", file: "lessons/0008-architecting-enterprise-ai-service.html", title: "Architecting an Enterprise AI Service from Scratch", topic: "Enterprise Architecture", anim: "Generic" }
];

/* ============================================================
   Production AI Architecture — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "platform-queues", title: "Platform & Queues",
    terms: [
      { term: "Decoupled Architecture", def: "Splitting slow work from request handling, usually with a queue and workers, so one does not block the other.", lesson: 1, tags: ["architecture","systems"] },
      { term: "Async Job Queue", def: "A queue of jobs that workers take and run in the background, outside the request that created them.", lesson: 2, tags: ["queues","scaling"] },
      { term: "HTTP 202 Accepted", def: "The status meaning a request was accepted for processing that has not finished and may still fail.", lesson: 2, tags: ["http","standards"] }
    ]
  },
  {
    id: "streaming-sessions", title: "Streaming & Sessions",
    terms: [
      { term: "Ghost Stream", def: "Generation that keeps running after the person reading it has disconnected, spending tokens for nobody.", lesson: 3, tags: ["streaming","pitfalls"] },
      { term: "Stateless Session Hydration", def: "Loading a conversation from a shared store at the start of a request, so any server can continue it.", lesson: 4, tags: ["sessions","stateless"] },
      { term: "Context Pruning", def: "Leaving out or summarising older turns so the history sent to the model fits a budget.", lesson: 4, tags: ["context","memory"] }
    ]
  },
  {
    id: "limits-isolation", title: "Limits & Multi-Tenancy",
    terms: [
      { term: "Tokens-Per-Minute", def: "A rate limit on how many tokens may be used in a minute; providers may count input and output separately.", lesson: 5, tags: ["rate-limiting","quotas"] },
      { term: "Noisy Neighbor Problem", def: "One busy tenant using so much of a shared resource that others are slowed or refused.", lesson: 5, tags: ["scaling","tenancy"] },
      { term: "Row-Level Security", def: "PostgreSQL table policies that limit which rows a role can read or change; superusers bypass them.", lesson: 6, tags: ["security","databases"] }
    ]
  },
  {
    id: "topologies", title: "Topologies & Cloud",
    terms: [
      { term: "AWS PrivateLink", def: "An AWS feature for reaching a service from a VPC without an internet gateway or public IP address.", lesson: 7, tags: ["cloud","security"] },
      { term: "WebGPU", def: "A browser API for using the device's GPU, including for machine learning; not supported in every browser.", lesson: 7, tags: ["edge","browsers"] },
      { term: "Bring Your Own Key", def: "An arrangement where the customer supplies or controls the encryption keys protecting their data.", lesson: 6, tags: ["security","encryption"] }
    ]
  }
];
