/* ============================================================
   AI Model Routing & Fallbacks — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-multi-model-spectrum", file: "lessons/0001-the-multi-model-spectrum.html", title: "The Multi-Model Spectrum: Matching Task to Tier", topic: "Model Spectrum", anim: "Generic" },
  { n: 2, id: "semantic-intent-request-routing", file: "lessons/0002-semantic-intent-request-routing.html", title: "Semantic and Intent-Based Request Routing", topic: "Intent Routing", anim: "Generic" },
  { n: 3, id: "complexity-based-cascades", file: "lessons/0003-complexity-based-cascades.html", title: "Complexity-Based Cascades (Fast Tier to Frontier Tier)", topic: "Complexity Cascades", anim: "Generic" },
  { n: 4, id: "provider-fallbacks-circuit-breakers", file: "lessons/0004-provider-fallbacks-circuit-breakers.html", title: "Provider Fallbacks and Circuit Breakers", topic: "Circuit Breakers", anim: "Generic" },
  { n: 5, id: "active-latency-error-routing", file: "lessons/0005-active-latency-error-routing.html", title: "Active Latency and Error Rate Routing", topic: "Adaptive Routing", anim: "Generic" },
  { n: 6, id: "cost-constrained-sla-routing", file: "lessons/0006-cost-constrained-sla-routing.html", title: "Cost-Constrained Optimization and SLA Routing", topic: "SLA Routing", anim: "Generic" },
  { n: 7, id: "enterprise-gateway-proxies-litellm", file: "lessons/0007-enterprise-gateway-proxies-litellm.html", title: "Enterprise Gateway Proxies: LiteLLM, Portkey", topic: "Proxy Gateways", anim: "Generic" },
  { n: 8, id: "building-intelligent-model-router", file: "lessons/0008-building-intelligent-model-router.html", title: "Building an Intelligent Multi-Provider Model Router", topic: "Router Engine", anim: "Generic" }
];

/* ============================================================
   AI Model Routing & Fallbacks — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "spectrum-routing", title: "Spectrum & Routing",
    terms: [
      { term: "Multi-Model Spectrum", def: "Using more than one price tier of model and choosing a tier for each request.", lesson: 1, tags: ["routing","architecture"] },
      { term: "Semantic Router", def: "A component that compares a message's vector with example sentences for each route and picks a route, or none.", as: ["router"], lesson: 2, tags: ["routing","embeddings"] },
      { term: "Centroid", def: "The average of a group of vectors, standing for the whole group.", lesson: 2, tags: ["embeddings","math"] }
    ]
  },
  {
    id: "cascades-breakers", title: "Cascades & Resilience",
    terms: [
      { term: "Complexity Cascade", def: "Calling a cheaper model first and escalating to a stronger one when a check on the answer fails.", lesson: 3, tags: ["cascades","optimization"] },
      { term: "Circuit Breaker", def: "A pattern that stops calls to a failing service for a while, then lets a few trial calls through.", lesson: 4, tags: ["resilience","patterns"] },
      { term: "EWMA Latency", def: "A running response time that gives recent calls more weight than old ones.", as: ["exponentially weighted moving average"], lesson: 5, tags: ["metrics","latency"] }
    ]
  },
  {
    id: "business-proxies", title: "Business & Gateways",
    terms: [
      { term: "SLA Routing", def: "Removing models that would break a customer's quality or time limit, then taking the cheapest left.", lesson: 6, tags: ["business","saas"] },
      { term: "LiteLLM Proxy", def: "An open-source gateway server with one request format, routing, fallbacks and keys for many model providers.", as: ["LiteLLM"], lesson: 7, tags: ["tools","proxies"] },
      { term: "Virtual API Key", def: "A credential issued by a gateway, which can carry its own spending budget, used instead of the provider's key.", as: ["virtual key"], lesson: 7, tags: ["governance","security"] }
    ]
  },
  {
    id: "synthesis", title: "Router Synthesis",
    terms: [
      { term: "Pre-Flight Scoring", def: "Cheap tests on a message, before any model call, to guess whether it needs a stronger model.", lesson: 3, tags: ["heuristics","routing"] },
      { term: "Exploration Traffic", def: "A small share of requests sent to a provider that is not currently best, so its score stays up to date.", lesson: 5, tags: ["telemetry","traffic"] },
      { term: "Intelligent Model Router", def: "A program that classifies a request, tries candidate models in order, skips unhealthy ones and logs what happened.", as: ["router"], lesson: 8, tags: ["architecture","systems"] }
    ]
  }
];
