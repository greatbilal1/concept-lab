/* ============================================================
   Transformers & Attention — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "sequential-bottleneck-rnns", file: "lessons/0001-sequential-bottleneck-rnns.html", title: "The Sequential Bottleneck of RNNs and LSTMs", topic: "Sequential Limits", anim: "Generic" },
  { n: 2, id: "attention-revolution-paper", file: "lessons/0002-attention-revolution-paper.html", title: "The Attention Revolution: Attention Is All You Need", topic: "Attention Paper", anim: "Generic" },
  { n: 3, id: "queries-keys-values-qkv", file: "lessons/0003-queries-keys-values-qkv.html", title: "Queries, Keys, and Values: The Information Retrieval Metaphor", topic: "QKV Intuition", anim: "Generic" },
  { n: 4, id: "scaled-dot-product-attention-math", file: "lessons/0004-scaled-dot-product-attention-math.html", title: "Scaled Dot-Product Attention: Math and Mechanics", topic: "Attention Math", anim: "Generic" },
  { n: 5, id: "multi-head-attention", file: "lessons/0005-multi-head-attention.html", title: "Multi-Head Attention: Attending to Multiple Relationships", topic: "Multi-Head", anim: "Generic" },
  { n: 6, id: "positional-encodings-order", file: "lessons/0006-positional-encodings-order.html", title: "Positional Encodings: Giving Sequences a Sense of Order", topic: "Positional Encoding", anim: "Generic" },
  { n: 7, id: "encoder-vs-decoder-bert-gpt", file: "lessons/0007-encoder-vs-decoder-bert-gpt.html", title: "Encoder vs Decoder Architectures (BERT vs GPT)", topic: "Architectures", anim: "Generic" },
  { n: 8, id: "complete-transformer-block", file: "lessons/0008-complete-transformer-block.html", title: "Residual Connections, LayerNorm, and Feed-Forward Networks", topic: "Transformer Block", anim: "Generic" }
];

/* ============================================================
   Transformers & Attention — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "attention-core", title: "Attention Core & QKV",
    terms: [
      { term: "Transformer", def: "A neural network built from attention and per-word feed-forward layers, with no recurrence.", lesson: 2, tags: ["transformers","architecture"] },
      { term: "Self-Attention", def: "Each token of a sequence scores the tokens of that same sequence and takes a weighted mix of them.", lesson: 2, tags: ["transformers","attention"] },
      { term: "QKV Projections", def: "Query, key and value vectors, made by multiplying a token vector by three learned matrices.", lesson: 3, tags: ["transformers","qkv"] }
    ]
  },
  {
    id: "math-heads", title: "Math & Heads",
    terms: [
      { term: "Scaled Dot-Product", def: "softmax(Q K^T / sqrt(d_k)) V. The division keeps large dot products from saturating softmax.", lesson: 4, tags: ["math","attention"] },
      { term: "Multi-Head Attention", def: "Several smaller attentions run side by side, each with its own matrices; their outputs are joined and mixed.", lesson: 5, tags: ["transformers","multi-head"] },
      { term: "FlashAttention", def: "An exact attention algorithm that works in tiles to move less data between GPU memory levels.", lesson: 4, tags: ["hardware","cuda"] }
    ]
  },
  {
    id: "order-masks", title: "Order & Masking",
    terms: [
      { term: "Permutation Invariance", def: "A result that does not change when the input order changes. Self-attention without positions is permutation equivariant: shuffled input gives the same outputs, shuffled.", lesson: 6, tags: ["theory","math"] },
      { term: "RoPE", def: "Rotary position embedding: rotates query and key vectors by position, so scores depend on the offset between tokens.", lesson: 6, tags: ["transformers","position"] },
      { term: "Causal Masking", def: "Setting scores for later positions to -infinity so each token attends only to itself and earlier ones.", lesson: 7, tags: ["transformers","decoders"] }
    ]
  },
  {
    id: "block-arch", title: "Block Architecture",
    terms: [
      { term: "Decoder-Only", def: "A Transformer that uses causal attention and predicts one token at a time, as GPT does.", lesson: 7, tags: ["architecture","llms"] },
      { term: "Feed-Forward Network", def: "The sub-layer that transforms each token separately: expand, apply a nonlinearity, shrink back.", lesson: 8, tags: ["architecture","mlp"] },
      { term: "RMSNorm", def: "Normalization that divides by the root mean square without subtracting the mean.", lesson: 8, tags: ["normalization","efficiency"] }
    ]
  }
];
