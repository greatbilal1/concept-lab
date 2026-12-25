/* ============================================================
   What Is AI? — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "from-rules-to-learning", file: "lessons/0001-from-rules-to-learning.html", title: "From Rules to Learning: The Core Shift", topic: "AI Foundations", anim: "Generic" },
  { n: 2, id: "deterministic-vs-probabilistic", file: "lessons/0002-deterministic-vs-probabilistic.html", title: "Deterministic Software vs Probabilistic Systems", topic: "Probabilistic Systems", anim: "Generic" },
  { n: 3, id: "supervised-unsupervised-rl", file: "lessons/0003-supervised-unsupervised-rl.html", title: "Supervised, Unsupervised, and Reinforcement Learning", topic: "Learning Paradigms", anim: "Generic" },
  { n: 4, id: "training-vs-inference", file: "lessons/0004-training-vs-inference.html", title: "The Training Phase vs The Inference Phase", topic: "Lifecycle", anim: "Generic" },
  { n: 5, id: "reasoning-vs-statistical-association", file: "lessons/0005-reasoning-vs-statistical-association.html", title: "What AI Cannot Do: Reasoning vs Statistical Association", topic: "Capabilities & Limits", anim: "Generic" },
  { n: 6, id: "hallucinations-and-stochasticity", file: "lessons/0006-hallucinations-and-stochasticity.html", title: "Hallucinations and Stochasticity Explained", topic: "Hallucinations", anim: "Generic" },
  { n: 7, id: "mental-models-probabilistic-software", file: "lessons/0007-mental-models-probabilistic-software.html", title: "Mental Models for Working with Probabilistic Software", topic: "Mental Models", anim: "Generic" },
  { n: 8, id: "modern-ai-landscape", file: "lessons/0008-modern-ai-landscape.html", title: "The Modern AI Landscape: Perception, Generation, and Agency", topic: "AI Landscape", anim: "Generic" }
];

/* ============================================================
   What Is AI? — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "foundations", title: "Foundations & Paradigms",
    terms: [
      { term: "Machine Learning", def: "Training a program, called a model, to make predictions or content from data instead of hand-writing the rules.", lesson: 1, tags: ["ai","foundations"] },
      { term: "Probabilistic System", def: "A system whose output is picked by chance from probabilities, so the same input can give different results.", lesson: 2, tags: ["ai","statistics"] },
      { term: "Supervised Learning", def: "Learning from examples that come with the correct answers.", lesson: 3, tags: ["ml","supervised"] }
    ]
  },
  {
    id: "lifecycle", title: "Lifecycle & Inference",
    terms: [
      { term: "Inference", def: "Using a trained model on new input. The weights are read, not changed.", lesson: 4, tags: ["ai","lifecycle"] },
      { term: "Model Weights", def: "The numbers a model multiplies or adds up to produce its output; training sets them.", as: ["weights"], lesson: 1, tags: ["ml","neural-nets"] },
      { term: "Fine-Tuning", def: "Further training of an already trained model on extra data.", lesson: 4, tags: ["ml","training"] }
    ]
  },
  {
    id: "limits", title: "Limits & Hallucinations",
    terms: [
      { term: "Hallucination", def: "A statement from a model that sounds plausible but is false.", lesson: 6, tags: ["ai","safety"] },
      { term: "Stochasticity", def: "Chance in how output is produced, for example when picking the next word.", lesson: 6, tags: ["ai","math"] },
      { term: "Grounding", def: "Giving the model trusted text and asking it to answer from that.", lesson: 6, tags: ["ai","rag"] }
    ]
  },
  {
    id: "architecture", title: "Architecture & Reasoning",
    terms: [
      { term: "Chain of Thought", def: "Prompting that has a model write intermediate reasoning steps before its answer.", as: ["chain-of-thought"], lesson: 5, tags: ["ai","prompting"] },
      { term: "Test-Time Compute", def: "Extra computation spent while answering, such as generating longer reasoning, rather than during training.", lesson: 5, tags: ["ai","reasoning"] },
      { term: "Autonomous Agent", def: "A system in which a model directs its own steps and tool use to reach a goal.", as: ["agent"], lesson: 8, tags: ["ai","agents"] }
    ]
  }
];
