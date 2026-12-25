/* ============================================================
   Vector Databases & Semantic Search — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "why-relational-databases-struggle-vectors", file: "lessons/0001-why-relational-databases-struggle-vectors.html", title: "Why Relational Databases Struggle with Vector Similarity at Scale", topic: "Vector Scale", anim: "Generic" },
  { n: 2, id: "vector-index-algorithms-hnsw-ivfflat", file: "lessons/0002-vector-index-algorithms-hnsw-ivfflat.html", title: "Vector Index Algorithms: Flat vs HNSW vs IVFFlat", topic: "Index Algorithms", anim: "Generic" },
  { n: 3, id: "vector-database-distance-metrics", file: "lessons/0003-vector-database-distance-metrics.html", title: "Distance Metrics: Cosine, L2 (Euclidean), and Inner Product", topic: "Metric Alignment", anim: "Generic" },
  { n: 4, id: "metadata-filtering-pre-vs-post", file: "lessons/0004-metadata-filtering-pre-vs-post.html", title: "Metadata Filtering: Pre-Filtering vs Post-Filtering", topic: "Filtered Search", anim: "Generic" },
  { n: 5, id: "hybrid-search-bm25-vectors", file: "lessons/0005-hybrid-search-bm25-vectors.html", title: "Hybrid Search: Combining BM25 Keyword Search with Vector Search", topic: "Hybrid Search", anim: "Generic" },
  { n: 6, id: "rrf-and-reranking-models", file: "lessons/0006-rrf-and-reranking-models.html", title: "Reciprocal Rank Fusion (RRF) and Re-ranking Models", topic: "Re-ranking", anim: "Generic" },
  { n: 7, id: "popular-vector-stores-comparison", file: "lessons/0007-popular-vector-stores-comparison.html", title: "Popular Vector Stores: pgvector, Chroma, Qdrant, Pinecone", topic: "Vector Stores", anim: "Generic" },
  { n: 8, id: "scaling-and-maintenance-production", file: "lessons/0008-scaling-and-maintenance-production.html", title: "Scaling and Maintenance: Index Build Times, Memory, and Updates", topic: "Production Operations", anim: "Generic" }
];

/* ============================================================
   Vector Databases & Semantic Search — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "curse", title: "Curse of Dimensionality",
    terms: [
      { term: "Curse of Dimensionality", def: "Problems that appear as vectors get many dimensions. For example, under many conditions the nearest and farthest points end up at almost the same distance.", as: ["dimensions"], lesson: 1, tags: ["math","vectors"] },
      { term: "Approximate Nearest Neighbor", def: "Index search (ANN) that skips rows to go faster, so it can miss some true nearest neighbours.", as: ["approximate nearest neighbour"], lesson: 1, tags: ["search","algorithms"] },
      { term: "Flat Index", def: "Exact search that measures the distance to every vector. Nothing to build.", lesson: 1, tags: ["search","indexing"] }
    ]
  },
  {
    id: "algorithms", title: "Index Algorithms",
    terms: [
      { term: "HNSW", def: "Hierarchical Navigable Small World: a layered graph index searched by walking links towards the query.", lesson: 2, tags: ["algorithms","hnsw"] },
      { term: "IVFFlat", def: "An index that groups vectors into lists around centres and searches only the nearest lists.", lesson: 2, tags: ["algorithms","clustering"] },
      { term: "Skip-List Graph", def: "The layered idea behind HNSW: few points and long jumps on top, every point and short jumps at the bottom.", as: ["HNSW"], lesson: 2, tags: ["data-structures","hnsw"] }
    ]
  },
  {
    id: "metrics-search", title: "Metrics & Hybrid Search",
    terms: [
      { term: "Cosine Distance", def: "1 minus cosine similarity; compares direction, not length. The <=> operator in pgvector.", lesson: 3, tags: ["metrics","pgvector"] },
      { term: "Metadata", def: "Extra fields stored with a vector, used to filter the search.", lesson: 4, tags: ["search","filtering"] },
      { term: "Reciprocal Rank Fusion", def: "Merges rankings by adding 1 / (k + rank) for each list a document appears in.", lesson: 6, tags: ["algorithms","hybrid"] }
    ]
  },
  {
    id: "operations", title: "Stores & Operations",
    terms: [
      { term: "pgvector", def: "An open-source PostgreSQL extension for storing vectors and searching them, exactly or with HNSW and IVFFlat indexes.", lesson: 7, tags: ["databases","postgres"] },
      { term: "ChromaDB", def: "An open-source vector store that can run inside a Python program or as a server.", lesson: 7, tags: ["databases","embedded"] },
      { term: "Product Quantization", def: "Compressing vectors by replacing parts of them with short codes from a codebook. Saves memory and loses precision.", as: ["Quantization"], lesson: 8, tags: ["compression","memory"] }
    ]
  }
];
