/* ============================================================
   LLM Observability & Tracing — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "inside-the-llm-black-box", file: "lessons/0001-inside-the-llm-black-box.html", title: "Inside the LLM Black Box: Why Logs Are Not Enough", topic: "Observability Need", anim: "Generic" },
  { n: 2, id: "traces-spans-opentelemetry", file: "lessons/0002-traces-spans-opentelemetry.html", title: "Traces, Spans, and OpenTelemetry for AI (OpenInference)", topic: "OpenTelemetry", anim: "Generic" },
  { n: 3, id: "token-accounting-cost-tracking-quotas", file: "lessons/0003-token-accounting-cost-tracking-quotas.html", title: "Token Accounting, Cost Tracking, and Quotas", topic: "Token Accounting", anim: "Generic" },
  { n: 4, id: "latency-profiling-ttft-throughput", file: "lessons/0004-latency-profiling-ttft-throughput.html", title: "Latency Profiling: TTFT, Generation Speed, and Bottlenecks", topic: "Latency Profiling", anim: "Generic" },
  { n: 5, id: "prompt-logging-and-pii-scrubbing", file: "lessons/0005-prompt-logging-and-pii-scrubbing.html", title: "Prompt and Response Logging with PII Scrubbing", topic: "Privacy Scrubbing", anim: "Generic" },
  { n: 6, id: "error-tracking-fallback-anomaly-alerts", file: "lessons/0006-error-tracking-fallback-anomaly-alerts.html", title: "Error Tracking, Fallback Detection, and Anomaly Alerts", topic: "Alerting & Errors", anim: "Generic" },
  { n: 7, id: "open-source-observability-langfuse-phoenix", file: "lessons/0007-open-source-observability-langfuse-phoenix.html", title: "Open-Source Observability Stacks: Langfuse, Arize Phoenix", topic: "Observability Stacks", anim: "Generic" },
  { n: 8, id: "instrumenting-production-ai-service", file: "lessons/0008-instrumenting-production-ai-service.html", title: "Instrumenting a Production AI Service End-to-End", topic: "Production Instrumentation", anim: "Generic" }
];

/* ============================================================
   LLM Observability & Tracing — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "telemetry-core", title: "Tracing & Spans",
    terms: [
      { term: "LLM Observability", def: "Being able to explain what a language model application did, from recorded traces, metrics and logs.", as: ["observability"], lesson: 1, tags: ["observability","mlops"] },
      { term: "Trace", def: "The path of one request, made of spans that share a trace ID.", lesson: 1, tags: ["telemetry","opentelemetry"] },
      { term: "Span", def: "One unit of work in a trace, with a name, start and end times, a parent and attributes.", lesson: 1, tags: ["telemetry","spans"] }
    ]
  },
  {
    id: "standards-costs", title: "Standards & Accounting",
    terms: [
      { term: "OpenInference", def: "A naming scheme from Arize for spans of AI applications, such as openinference.span.kind and llm.model_name.", lesson: 2, tags: ["standards","opentelemetry"] },
      { term: "Token Accounting", def: "Recording the token counts a provider reports and pricing them per user, feature or request.", lesson: 3, tags: ["economics","billing"] },
      { term: "Pre-Flight Quota Gate", def: "A check, before calling the model, that the user has not already used up their budget.", as: ["quota check"], lesson: 3, tags: ["saas","quotas"] }
    ]
  },
  {
    id: "latency-privacy", title: "Latency & Privacy",
    terms: [
      { term: "Inter-Token Latency", def: "The time between one streamed token and the next. Code often measures it between chunks, which may hold more than one token.", as: ["generation time"], lesson: 4, tags: ["latency","metrics"] },
      { term: "PII Scrubbing", def: "Removing or masking data that points to a person before it is stored or exported.", lesson: 5, tags: ["privacy","security"] },
      { term: "Microsoft Presidio", def: "An open-source toolkit, started at Microsoft and now run by Data Privacy Stack, that finds and anonymizes PII. It does not guarantee to find all of it.", lesson: 5, tags: ["tools","privacy"] }
    ]
  },
  {
    id: "platforms", title: "Platforms & Alerting",
    terms: [
      { term: "Langfuse", def: "An open-source platform built on OpenTelemetry for tracing and evaluating language model applications.", lesson: 7, tags: ["tools","platforms"] },
      { term: "Arize Phoenix", def: "A platform from Arize for tracing and evaluating AI applications, licensed under the Elastic License 2.0.", lesson: 7, tags: ["tools","rag"] },
      { term: "Fallback Detection", def: "Noticing that a backup model served a request, by comparing the model asked for with the model that answered.", lesson: 6, tags: ["resilience","alerting"] }
    ]
  }
];
