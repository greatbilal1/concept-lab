/* ============================================================
   Embeddings Explained — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "from-words-to-vectors", file: "lessons/0001-from-words-to-vectors.html", title: "From Words to Vectors: The Geometry of Meaning", topic: "Vector Geometry", anim: "Generic" },
  { n: 2, id: "one-hot-vs-dense-embeddings", file: "lessons/0002-one-hot-vs-dense-embeddings.html", title: "One-Hot Encoding vs Dense Embeddings", topic: "Dense vs Sparse", anim: "Generic" },
  { n: 3, id: "distance-metrics-cosine-dot-euclidean", file: "lessons/0003-distance-metrics-cosine-dot-euclidean.html", title: "Distance Metrics: Cosine Similarity, Dot Product, Euclidean", topic: "Similarity Metrics", anim: "Generic" },
  { n: 4, id: "semantic-vector-arithmetic", file: "lessons/0004-semantic-vector-arithmetic.html", title: "Semantic Vector Spaces: Vector Arithmetic", topic: "Vector Math", anim: "Generic" },
  { n: 5, id: "sentence-document-embeddings", file: "lessons/0005-sentence-document-embeddings.html", title: "Sentence and Document Embeddings", topic: "Text Embeddings", anim: "Generic" },
  { n: 6, id: "multimodal-embeddings-clip", file: "lessons/0006-multimodal-embeddings-clip.html", title: "Multimodal Embeddings: Aligning Text and Images", topic: "Multimodal", anim: "Generic" },
  { n: 7, id: "visualizing-high-dimensions-tsne-umap", file: "lessons/0007-visualizing-high-dimensions-tsne-umap.html", title: "Visualizing High Dimensions: t-SNE and UMAP", topic: "Dimensionality Reduction", anim: "Generic" },
  { n: 8, id: "practical-embedding-models", file: "lessons/0008-practical-embedding-models.html", title: "Practical Embedding Models and Best Practices", topic: "Production Embeddings", anim: "Generic" }
];

/* ============================================================
   Embeddings Explained — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "geometry", title: "Geometry & Representation",
    terms: [
      { term: "Embedding", def: "A list of numbers that represents a piece of content by its meaning.", lesson: 1, tags: ["embeddings","math"] },
      { term: "Dense Representation", def: "A short vector with a value in most positions, learned from data, unlike a long mostly-zero one-hot vector.", as: ["dense"], lesson: 2, tags: ["embeddings","types"] },
      { term: "Semantic Vector Space", def: "The space embeddings live in, where closeness stands for similarity as the model learned it.", lesson: 1, tags: ["math","nlp"] }
    ]
  },
  {
    id: "similarity", title: "Similarity & Math",
    terms: [
      { term: "Cosine Similarity", def: "The dot product divided by both lengths, so only direction counts. Ranges from -1 to 1.", lesson: 3, tags: ["math","similarity"] },
      { term: "Dot Product", def: "Multiply two vectors position by position and add. Affected by direction and length.", lesson: 3, tags: ["math","linear-algebra"] },
      { term: "Vector Analogy", def: "Solving a is to b as c is to ? with b - a + c; implementations usually exclude the three input words.", lesson: 4, tags: ["nlp","word2vec"] }
    ]
  },
  {
    id: "modalities", title: "Sentences & Modalities",
    terms: [
      { term: "Sentence-BERT", def: "BERT with pooling, fine-tuned so each sentence gets one vector that can be compared by cosine similarity.", lesson: 5, tags: ["transformers","models"] },
      { term: "CLIP", def: "A model with an image encoder and a text encoder trained on pairs into one shared space.", lesson: 6, tags: ["multimodal","vision"] },
      { term: "Contrastive Loss", def: "A training loss that raises the similarity of matching pairs and lowers that of mismatched ones.", lesson: 6, tags: ["training","loss"] }
    ]
  },
  {
    id: "production", title: "Production & Visualization",
    terms: [
      { term: "UMAP", def: "A method that reduces vectors to fewer dimensions, often 2 for plotting. It can distort density and split clusters.", lesson: 7, tags: ["visualization","dimension-reduction"] },
      { term: "Matryoshka Embeddings", def: "Embeddings trained so that the first part of each vector is useful on its own.", as: ["Matryoshka"], lesson: 8, tags: ["embeddings","efficiency"] },
      { term: "MTEB", def: "Massive Text Embedding Benchmark: tests text embedding models across many tasks and languages.", lesson: 8, tags: ["benchmarks","evals"] }
    ]
  }
];
