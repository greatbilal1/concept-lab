/* ============================================================
   Prompt Engineering — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "anatomy-of-effective-system-prompt", file: "lessons/0001-anatomy-of-effective-system-prompt.html", title: "The Anatomy of an Effective System Prompt", topic: "System Prompts", anim: "Generic" },
  { n: 2, id: "instructions-delimiters-formatting", file: "lessons/0002-instructions-delimiters-formatting.html", title: "Clear Instructions, Delimiters, and Markdown Formatting", topic: "Delimiters", anim: "Generic" },
  { n: 3, id: "zero-shot-vs-few-shot-prompting", file: "lessons/0003-zero-shot-vs-few-shot-prompting.html", title: "Zero-Shot vs Few-Shot Prompting: The Power of Examples", topic: "Few-Shot Learning", anim: "Generic" },
  { n: 4, id: "chain-of-thought-reasoning", file: "lessons/0004-chain-of-thought-reasoning.html", title: "Chain-of-Thought (CoT): 'Think Step by Step'", topic: "Chain of Thought", anim: "Generic" },
  { n: 5, id: "persona-and-role-assignment", file: "lessons/0005-persona-and-role-assignment.html", title: "Persona and Role Assignment", topic: "Personas", anim: "Generic" },
  { n: 6, id: "negative-prompting-and-guardrails", file: "lessons/0006-negative-prompting-and-guardrails.html", title: "Negative Prompting and Guardrails: 'Do NOT do X'", topic: "Negative Constraints", anim: "Generic" },
  { n: 7, id: "handling-ambiguity-clarifying-questions", file: "lessons/0007-handling-ambiguity-clarifying-questions.html", title: "Handling Ambiguity and Asking Clarifying Questions", topic: "Clarifying Q&A", anim: "Generic" },
  { n: 8, id: "systematic-prompt-eval-versioning", file: "lessons/0008-systematic-prompt-eval-versioning.html", title: "Systematic Prompt Evaluation and Versioning", topic: "Prompt Evals", anim: "Generic" }
];

/* ============================================================
   Prompt Engineering — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "prompts", title: "System Prompts & Delimiters",
    terms: [
      { term: "System Prompt", def: "The standing briefing sent with a request, apart from the message being handled: role, job, context and output rules.", lesson: 1, tags: ["prompting","roles"] },
      { term: "Delimiter", def: "A marker that shows where a part of a prompt starts and ends.", lesson: 2, tags: ["prompting","security"] },
    ]
  },
  {
    id: "techniques", title: "Few-Shot & Reasoning",
    terms: [
      { term: "Few-Shot Prompting", def: "Including a few example inputs with the wanted answers in the prompt. No training happens.", lesson: 3, tags: ["prompting","few-shot"] },
      { term: "Chain of Thought", def: "Asking for intermediate reasoning steps before the final answer.", lesson: 4, tags: ["reasoning","prompting"] },
      { term: "Persona Steering", def: "Giving the model a role to focus its behaviour and tone. A role adds no facts.", as: ["role"], lesson: 5, tags: ["prompting","personas"] }
    ]
  },
  {
    id: "guardrails", title: "Guardrails & Clarification",
    terms: [
      { term: "Negative Prompting", def: "Stating what the model must not do. Usually clearer when paired with what to do instead and why.", lesson: 6, tags: ["prompting","guardrails"] },
      { term: "Clarification Protocol", def: "A rule for when to ask the user a question, when to proceed with a stated assumption and when to leave the item for a person.", as: ["ambiguous"], lesson: 7, tags: ["agents","workflow"] },
      { term: "Scope Restraint", def: "An instruction naming what the model may do and what is left to others. Code and permissions enforce it.", as: ["scope"], lesson: 6, tags: ["safety","agents"] }
    ]
  },
  {
    id: "evaluation", title: "Evaluation & Tooling",
    terms: [
      { term: "Eval", def: "A repeatable test that scores a prompt's answers on a set of examples.", lesson: 8, tags: ["evals","ci"] },
      { term: "LLM-as-a-Judge", def: "Using a model with a rubric to grade another model's output. Check the grader before trusting it.", as: ["judge"], lesson: 8, tags: ["evals","metrics"] },
      { term: "Golden Eval Dataset", def: "A set of realistic inputs, including edge cases, with the expected results.", as: ["test set","examples"], lesson: 8, tags: ["evals","testing"] }
    ]
  }
];
