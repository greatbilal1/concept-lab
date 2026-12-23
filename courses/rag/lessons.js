/* ============================================================
   Retrieval-Augmented Generation (RAG) — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "why-llms-need-external-knowledge", file: "lessons/0001-why-llms-need-external-knowledge.html", title: "Why LLMs Need External Knowledge: Hallucinations and Knowledge Cutoffs", topic: "Knowledge Limits", anim: "Generic" },
  { n: 2, id: "rag-pipeline-architecture", file: "lessons/0002-rag-pipeline-architecture.html", title: "The RAG Pipeline Architecture: Ingest, Embed, Retrieve, Generate", topic: "Pipeline Architecture", anim: "Generic" },
  { n: 3, id: "document-parsing-and-chunking", file: "lessons/0003-document-parsing-and-chunking.html", title: "Document Parsing and Chunking Strategies", topic: "Chunking Strategies", anim: "Generic" },
  { n: 4, id: "chunk-overlap-and-metadata-tagging", file: "lessons/0004-chunk-overlap-and-metadata-tagging.html", title: "Chunk Overlap and Metadata Tagging", topic: "Chunk Enrichment", anim: "Generic" },
  { n: 5, id: "retrieving-top-k-chunks", file: "lessons/0005-retrieving-top-k-chunks.html", title: "Retrieving the Top-K Chunks with Vector Similarity", topic: "Vector Retrieval", anim: "Generic" },
  { n: 6, id: "prompt-construction-grounding-context", file: "lessons/0006-prompt-construction-grounding-context.html", title: "Prompt Construction: Grounding the Model in Retrieved Context", topic: "Grounding Prompts", anim: "Generic" },
  { n: 7, id: "citation-and-source-attribution", file: "lessons/0007-citation-and-source-attribution.html", title: "Citation and Source Attribution in Generated Answers", topic: "Citations", anim: "Generic" },
  { n: 8, id: "common-rag-failure-modes", file: "lessons/0008-common-rag-failure-modes.html", title: "Common RAG Failure Modes: Irrelevant Retrieval and Lost Context", topic: "RAG Triage", anim: "Generic" }
];

/* ============================================================
   Retrieval-Augmented Generation (RAG) — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "fundamentals", title: "RAG Fundamentals",
    terms: [
      { term: "RAG", def: "Retrieval-augmented generation: find text that is relevant to a question, put it in the prompt, and let the model answer from it.", lesson: 1, tags: ["rag","architecture"] },
      { term: "Hallucination", def: "A fluent, confident model answer that is not true or not supported by its sources.", lesson: 1, tags: ["models","limits"] },
      { term: "Parametric Memory", def: "Facts a model absorbed into its internal numbers (parameters) during training, as opposed to text it is shown.", lesson: 1, tags: ["ai","memory"] },
      { term: "Knowledge Cutoff", def: "The date a model's training data ends. Later facts must be supplied in the prompt.", lesson: 1, tags: ["models","limits"] },
      { term: "Token", def: "A short piece of text, often part of a word. Models read and write in tokens.", lesson: 1, tags: ["models","text"] }
    ]
  },
  {
    id: "pipeline", title: "Pipeline & Chunking",
    terms: [
      { term: "Ingestion Pipeline", def: "The work done before any question arrives: parse documents, cut them into chunks, embed the chunks and index them.", lesson: 2, tags: ["data","pipeline"] },
      { term: "Embedding", def: "A list of numbers that stands for a text, made so that texts with similar meanings get similar numbers.", lesson: 2, tags: ["embeddings","search"] },
      { term: "Index", def: "The stored embeddings of all chunks, ready to be searched.", lesson: 2, tags: ["search","pipeline"] },
      { term: "Chunk", def: "A short passage cut from a document. The unit that is embedded, retrieved and cited.", lesson: 3, tags: ["chunking"] },
      { term: "Parsing", def: "Pulling the useful text out of a file and leaving out menus, layout and other clutter.", lesson: 3, tags: ["data","pipeline"] },
      { term: "Recursive Splitting", def: "Cutting at the largest natural break first (blank lines), then line breaks, then spaces, only while a piece is still too long.", lesson: 3, tags: ["chunking","nlp"] },
      { term: "Chunk Overlap", def: "Repeating the end of one chunk at the start of the next, so a fact on the boundary appears whole at least once.", lesson: 4, tags: ["chunking","context"] },
      { term: "Metadata", def: "Labels stored with a chunk, such as its source, date and who may read it. Used to filter and to cite.", lesson: 4, tags: ["filtering","data"] }
    ]
  },
  {
    id: "retrieval", title: "Retrieval & Grounding",
    terms: [
      { term: "Cosine Similarity", def: "A score for how closely two vectors point the same way. 1 means the same direction, 0 means at right angles.", lesson: 5, tags: ["similarity","search"] },
      { term: "Top-K Retrieval", def: "Returning the k chunks that score best against the question. It returns k chunks even if none are relevant.", lesson: 5, tags: ["retrieval","search"] },
      { term: "Grounding Directive", def: "A prompt instruction to answer only from the supplied documents, usually with a fallback for when they lack the answer.", lesson: 6, tags: ["prompting","safety"] },
      { term: "Source Attribution", def: "Marking each statement in an answer with the document that supports it, so a reader can check it.", lesson: 7, tags: ["citations","auditability"] }
    ]
  },
  {
    id: "triage", title: "Search & Triage",
    terms: [
      { term: "Hybrid Search", def: "Running keyword search and search by meaning together and combining the results. Keywords catch exact codes and names.", lesson: 8, tags: ["search","hybrid"] },
      { term: "Missing Content", def: "A failure where no document holds the answer, so no search or prompt can produce it.", lesson: 8, tags: ["debugging","rag"] },
      { term: "Retrieval Failure", def: "A failure where the answer is in the documents but its chunk was not retrieved.", lesson: 8, tags: ["debugging","rag"] },
      { term: "Generation Failure", def: "A failure where the right chunk was in the prompt but the model ignored or misread it.", lesson: 8, tags: ["debugging","rag"] }
    ]
  }
];
