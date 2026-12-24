/* ============================================================
   Local Models vs Cloud Models — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "running-models-locally-ollama-vllm", file: "lessons/0001-running-models-locally-ollama-vllm.html", title: "Running Models Locally: Ollama, vLLM, and llama.cpp", topic: "Local Runtimes", anim: "Generic" },
  { n: 2, id: "hardware-requirements-vram-unified-memory", file: "lessons/0002-hardware-requirements-vram-unified-memory.html", title: "Hardware Requirements: VRAM, Unified Memory, and Quantization", topic: "Hardware Math", anim: "Generic" },
  { n: 3, id: "quantization-explained-gguf-awq", file: "lessons/0003-quantization-explained-gguf-awq.html", title: "Quantization Explained: FP16, INT8, INT4 (GGUF, AWQ, EXL2)", topic: "Quantization", anim: "Generic" },
  { n: 4, id: "privacy-compliance-data-sovereignty", file: "lessons/0004-privacy-compliance-data-sovereignty.html", title: "Privacy, Compliance, and Data Sovereignty (GDPR, HIPAA)", topic: "Data Sovereignty", anim: "Generic" },
  { n: 5, id: "latency-and-offline-capabilities", file: "lessons/0005-latency-and-offline-capabilities.html", title: "Latency and Offline Capabilities", topic: "Offline Operations", anim: "Generic" },
  { n: 6, id: "tco-cloud-bills-vs-hardware-costs", file: "lessons/0006-tco-cloud-bills-vs-hardware-costs.html", title: "Total Cost of Ownership: Cloud API Bills vs Local Hardware Costs", topic: "TCO Analysis", anim: "Generic" },
  { n: 7, id: "hybrid-architectures-local-cloud", file: "lessons/0007-hybrid-architectures-local-cloud.html", title: "Hybrid Architectures: Local Drafting, Cloud Reasoning", topic: "Hybrid Systems", anim: "Generic" },
  { n: 8, id: "deploying-private-models-cloud-gpus", file: "lessons/0008-deploying-private-models-cloud-gpus.html", title: "Deploying Private Open-Source Models to Cloud GPUs", topic: "Private Cloud Deployment", anim: "Generic" }
];

/* ============================================================
   Local Models vs Cloud Models — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "runtimes", title: "Runtimes & Hardware",
    terms: [
      { term: "llama.cpp", def: "An inference engine written in C/C++ that loads GGUF model files and can serve them over an OpenAI-style API.", lesson: 1, tags: ["runtimes","c++"] },
      { term: "Ollama", def: "A command line and local server for pulling and running models; it listens on 127.0.0.1:11434 by default.", lesson: 1, tags: ["tools","local-ai"] },
      { term: "vLLM", def: "A serving engine for many simultaneous requests; PagedAttention manages KV cache memory in blocks to waste less of it.", lesson: 1, tags: ["serving","mlops"] }
    ]
  },
  {
    id: "memory", title: "Memory & Quantization",
    terms: [
      { term: "Unified Memory", def: "One memory pool shared by CPU and GPU, as on Apple silicon; the operating system uses it too.", lesson: 2, tags: ["hardware","apple"] },
      { term: "GGUF", def: "A single-file binary model format for GGML-based runtimes, holding weights and the information needed to load them.", lesson: 3, tags: ["formats","quantization"] },
      { term: "AWQ", def: "Activation-aware Weight Quantization: a low-bit method that uses activations to find and protect important weights.", lesson: 3, tags: ["quantization","algorithms"] }
    ]
  },
  {
    id: "compliance", title: "Compliance & Economics",
    terms: [
      { term: "Air-Gapping", def: "Keeping a machine with no network connection to the outside.", as: ["air-gapped"], lesson: 4, tags: ["security","compliance"] },
      { term: "Total Cost of Ownership", def: "All costs of running something: hardware, power, staff time and replacement.", lesson: 6, tags: ["economics","finance"] },
      { term: "Data Sovereignty", def: "Rules about where data is kept and processed and which country's law covers it.", lesson: 4, tags: ["legal","compliance"] }
    ]
  },
  {
    id: "architectures", title: "Hybrid & Cloud Deployment",
    terms: [
      { term: "Hybrid Architecture", def: "A setup where code routes each request to a local or a cloud model.", lesson: 7, tags: ["architecture","hybrid"] },
      { term: "Scale-to-Zero", def: "Running no workers when there are no requests; the next request waits for a cold start.", lesson: 8, tags: ["cloud","serverless"] },
      { term: "Tensor Parallelism", def: "Splitting the work of each model layer across several GPUs.", lesson: 8, tags: ["distributed","gpu"] }
    ]
  }
];
