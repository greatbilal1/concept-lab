/* ============================================================
   AI Guardrails & Validation — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-bounded-system-why-guardrails", file: "lessons/0001-the-bounded-system-why-guardrails.html", title: "The Bounded System: Why Models Need Guardrails", topic: "Bounded Systems", anim: "Generic" },
  { n: 2, id: "input-filtering-topicality-jailbreaks", file: "lessons/0002-input-filtering-topicality-jailbreaks.html", title: "Input Filtering: Topicality, Jailbreaks, and PII Scrubbing", topic: "Input Filters", anim: "Generic" },
  { n: 3, id: "output-validation-schemas-hallucination", file: "lessons/0003-output-validation-schemas-hallucination.html", title: "Output Validation: JSON Schemas, Hallucination Checks, and Toxic Language", topic: "Output Validation", anim: "Generic" },
  { n: 4, id: "open-source-guardrails-frameworks", file: "lessons/0004-open-source-guardrails-frameworks.html", title: "Open-Source Guardrails Frameworks: NeMo Guardrails, Guardrails AI", topic: "Guardrail Frameworks", anim: "Generic" },
  { n: 5, id: "content-moderation-multimodal-screening", file: "lessons/0005-content-moderation-multimodal-screening.html", title: "Content Moderation APIs and Multi-Modal Screening", topic: "Moderation APIs", anim: "Generic" },
  { n: 6, id: "allow-lists-deny-lists-action-spaces", file: "lessons/0006-allow-lists-deny-lists-action-spaces.html", title: "Allow-Lists, Deny-Lists, and Constrained Action Spaces", topic: "Action Bounding", anim: "Generic" },
  { n: 7, id: "human-escalation-policy-enforcement", file: "lessons/0007-human-escalation-policy-enforcement.html", title: "Human Escalation and Policy Enforcement Loops", topic: "Human Escalation", anim: "Generic" },
  { n: 8, id: "building-production-guardrail-gateway", file: "lessons/0008-building-production-guardrail-gateway.html", title: "Building a Production AI Guardrail Gateway", topic: "Guardrail Gateway", anim: "Generic" }
];

/* ============================================================
   AI Guardrails & Validation — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "guardrail-core", title: "Guardrails & Perimeter",
    terms: [
      { term: "AI Guardrail", def: "A check in your own code, outside the model, on what goes in, what comes out or what gets run.", lesson: 1, tags: ["guardrails","security"] },
      { term: "Topicality Filtering", def: "Checking whether a message belongs to the business the assistant serves, with keywords or a classifier.", as: ["on topic","off_topic"], lesson: 2, tags: ["filtering","topicality"] },
      { term: "Llama Guard", def: "A safety classifier model from Meta that labels prompts and replies as safe or unsafe.", as: ["classifier model"], lesson: 2, tags: ["models","safety"] }
    ]
  },
  {
    id: "validation-output", title: "Validation & Secrets",
    terms: [
      { term: "Output Validation", def: "Checking a reply's format, values and facts before your program uses or shows it.", lesson: 3, tags: ["validation","schemas"] },
      { term: "Credential Leak Scanning", def: "Searching a reply for known secret patterns or values. It finds only what it was told about.", as: ["secrets"], lesson: 3, tags: ["security","secrets"] },
      { term: "Self-Healing Schema Loop", def: "Asking the model to repair an invalid reply, with a retry limit and the full checks run again.", as: ["invalid reply"], lesson: 3, tags: ["patterns","schemas"] }
    ]
  },
  {
    id: "frameworks", title: "Frameworks & Moderation",
    terms: [
      { term: "NeMo Guardrails", def: "NVIDIA's open-source library with input, retrieval, dialog, execution and output rails.", lesson: 4, tags: ["tools","frameworks"] },
      { term: "Guardrails AI", def: "A Python library that runs validators on a Guard, each with a chosen action on failure.", lesson: 4, tags: ["tools","frameworks"] },
      { term: "Moderation model", def: "A model that labels text as harmful or not, by category.", lesson: 5, tags: ["apis","moderation"] }
    ]
  },
  {
    id: "architecture-ops", title: "Architecture & Operations",
    terms: [
      { term: "Allow-list", def: "A list of the only things permitted; everything else is refused.", lesson: 6, tags: ["security","rbac"] },
      { term: "Human Escalation Protocol", def: "Pausing a risky action until an authorised person approves it, and recording the decision.", as: ["ask a person"], lesson: 7, tags: ["operations","human"] },
      { term: "Guardrail Gateway", def: "One shared function or service that applies input and output checks for several assistants.", lesson: 8, tags: ["architecture","gateways"] }
    ]
  }
];
