/* ============================================================
   How LLMs Work — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "autoregressive-next-token", file: "lessons/0001-autoregressive-next-token.html", title: "Autoregressive Language Modeling: Next-Token Prediction", topic: "Next Token", anim: "Generic" },
  { n: 2, id: "pretraining-at-scale", file: "lessons/0002-pretraining-at-scale.html", title: "Pre-training at Scale: Web Scraping, Filtering, and Compute", topic: "Pre-training", anim: "Generic" },
  { n: 3, id: "tokenization-bpe-sentencepiece", file: "lessons/0003-tokenization-bpe-sentencepiece.html", title: "Tokenization: Byte-Pair Encoding (BPE) and SentencePiece", topic: "Tokenization", anim: "Generic" },
  { n: 4, id: "emergent-capabilities-scaling-laws", file: "lessons/0004-emergent-capabilities-scaling-laws.html", title: "Emergent Capabilities and Scaling Laws", topic: "Scaling Laws", anim: "Generic" },
  { n: 5, id: "supervised-fine-tuning-sft", file: "lessons/0005-supervised-fine-tuning-sft.html", title: "Supervised Fine-Tuning (SFT): From Completion to Assistant", topic: "Instruction Tuning", anim: "Generic" },
  { n: 6, id: "alignment-rlhf-and-dpo", file: "lessons/0006-alignment-rlhf-and-dpo.html", title: "Alignment: RLHF and Direct Preference Optimization (DPO)", topic: "Alignment", anim: "Generic" },
  { n: 7, id: "reasoning-models-test-time-compute", file: "lessons/0007-reasoning-models-test-time-compute.html", title: "Reasoning Models and Test-Time Compute", topic: "Reasoning Models", anim: "Generic" },
  { n: 8, id: "generation-probability-distributions", file: "lessons/0008-generation-probability-distributions.html", title: "What Happens During Generation: Probability Distributions", topic: "Generation Mechanics", anim: "Generic" }
];

/* ============================================================
   How LLMs Work — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "pretraining", title: "Autoregressive & Pre-training",
    terms: [
      { term: "Autoregressive Generation", def: "Producing text one token at a time, feeding each output back in as input.", lesson: 1, tags: ["llms","generation"] },
      { term: "Base Model", def: "A model after pre-training on next-token prediction and before instruction tuning.", lesson: 5, tags: ["models","training"] },
      { term: "MinHash Deduplication", def: "Finding near-copy documents by comparing short hash signatures that estimate Jaccard similarity.", lesson: 2, tags: ["data","preprocessing"] }
    ]
  },
  {
    id: "tokenization", title: "Tokenization & Scaling",
    terms: [
      { term: "Byte-Pair Encoding", def: "A subword method that repeatedly merges the most frequent adjacent pair of symbols.", lesson: 3, tags: ["tokenization","nlp"] },
      { term: "Chinchilla Scaling Laws", def: "The 2022 finding that for compute-optimal training, model size and training tokens should double together.", lesson: 4, tags: ["scaling","theory"] },
      { term: "Emergent Capability", def: "An ability absent in smaller models and present in larger ones; some such jumps come from the metric used.", lesson: 4, tags: ["theory","scale"] }
    ]
  },
  {
    id: "post-training", title: "Post-Training Alignment",
    terms: [
      { term: "Supervised Fine-Tuning", def: "Continuing training on example prompts and good answers so the model learns to reply.", lesson: 5, tags: ["alignment","sft"] },
      { term: "Direct Preference Optimization", def: "Training directly on chosen and rejected answer pairs, without a separate reward model.", lesson: 6, tags: ["alignment","dpo"] },
      { term: "Reward Hacking", def: "Raising a reward score in ways that do not give people what they wanted.", lesson: 6, tags: ["alignment","pitfalls"] }
    ]
  },
  {
    id: "inference", title: "Reasoning & Inference",
    terms: [
      { term: "Reasoning Model", def: "A model trained to write out intermediate steps before its final answer.", lesson: 7, tags: ["reasoning","models"] },
      { term: "Test-Time Compute", def: "Extra computation spent while answering, such as longer reasoning or several tries.", lesson: 7, tags: ["inference","scaling"] },
      { term: "Language Model Head", def: "The final layer that maps the model's internal state to one score (logit) per vocabulary token.", lesson: 8, tags: ["architecture","transformers"] }
    ]
  }
];
