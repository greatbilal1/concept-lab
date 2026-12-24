/* ============================================================
   RAG Evaluation — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "deconstructing-rag-evaluation", file: "lessons/0001-deconstructing-rag-evaluation.html", title: "Deconstructing RAG Evaluation: Retrieval vs Generation", topic: "RAG Triad", anim: "Generic" },
  { n: 2, id: "evaluating-retrieval-recall-precision", file: "lessons/0002-evaluating-retrieval-recall-precision.html", title: "Evaluating Retrieval: Context Recall and Precision", topic: "Retrieval Metrics", anim: "Generic" },
  { n: 3, id: "evaluating-generation-faithfulness-relevance", file: "lessons/0003-evaluating-generation-faithfulness-relevance.html", title: "Evaluating Generation: Faithfulness and Answer Relevance", topic: "Generation Metrics", anim: "Generic" },
  { n: 4, id: "ragas-and-trulens-frameworks", file: "lessons/0004-ragas-and-trulens-frameworks.html", title: "The Ragas and TruLens Frameworks", topic: "Eval Frameworks", anim: "Generic" },
  { n: 5, id: "synthetic-test-generation-rag", file: "lessons/0005-synthetic-test-generation-rag.html", title: "Synthetic Test Generation for RAG", topic: "Synthetic Datasets", anim: "Generic" },
  { n: 6, id: "failure-mode-diagnosis-triaging", file: "lessons/0006-failure-mode-diagnosis-triaging.html", title: "Failure Mode Diagnosis: Triaging Broken Answers", topic: "RAG Triage", anim: "Generic" },
  { n: 7, id: "benchmarking-embeddings-chunking-matrix", file: "lessons/0007-benchmarking-embeddings-chunking-matrix.html", title: "Benchmarking Embedding Models and Chunking Strategies", topic: "Matrix Benchmarks", anim: "Generic" },
  { n: 8, id: "building-automated-rag-eval-pipeline", file: "lessons/0008-building-automated-rag-eval-pipeline.html", title: "Building an Automated RAG Evaluation Pipeline", topic: "Continuous RAG Evals", anim: "Generic" }
];

/* ============================================================
   RAG Evaluation — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "triad", title: "The RAG Triad",
    terms: [
      { term: "RAG Triad", def: "Three checks: context relevance (question and chunks), groundedness (chunks and answer) and answer relevance (question and answer).", lesson: 1, tags: ["evals","rag"] },
      { term: "Context Recall", def: "The share of what was needed that the retriever actually returned. Needs a reference.", lesson: 2, tags: ["retrieval","metrics"] },
      { term: "Context Precision", def: "An average of precision at k over the ranks holding a relevant chunk, so relevant chunks near the top score higher.", lesson: 2, tags: ["retrieval","ranking"] }
    ]
  },
  {
    id: "generation-metrics", title: "Generation Metrics",
    terms: [
      { term: "Faithfulness", def: "Claims in the answer supported by the retrieved context, divided by all claims. It does not check truth.", lesson: 3, tags: ["generation","grounding"] },
      { term: "Answer Relevance", def: "Whether the answer addresses the question. Ragas compares questions generated from the answer with the real one.", lesson: 3, tags: ["generation","relevance"] },
      { term: "Ragas", def: "An open source Python library that scores RAG records, mostly using a language model as judge.", lesson: 4, tags: ["tools","evals"] }
    ]
  },
  {
    id: "synthesis-triage", title: "Synthesis & Triage",
    terms: [
      { term: "Synthetic Test Generation", def: "Using a model to write questions and reference answers from your documents. Needs filtering and review.", lesson: 5, tags: ["datasets","synthesis"] },
      { term: "Retrieval Miss", def: "The supporting text exists but does not rank within the top k results.", as: ["Missed the top"], lesson: 6, tags: ["debugging","retrieval"] },
      { term: "Context Dilution", def: "Irrelevant chunks in the prompt that make it harder for the model to extract the answer.", as: ["Not in context"], lesson: 6, tags: ["attention","pitfalls"] }
    ]
  },
  {
    id: "benchmarks", title: "Optimization & Gates",
    terms: [
      { term: "TruLens", def: "An open source library that traces a running app, scores it with feedback functions and shows a dashboard.", lesson: 4, tags: ["tools","observability"] },
      { term: "Matrix Benchmark", def: "Scoring each combination of settings, such as chunk size and embedding model, on the same questions.", lesson: 7, tags: ["experiments","optimization"] },
      { term: "Continuous RAG Gate", def: "An automated check that fails a build when scores drop below your floors or a critical case fails.", as: ["gate"], lesson: 8, tags: ["ci","quality"] }
    ]
  }
];
