/* ============================================================
   How AI Coding Agents Work — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "from-autocomplete-to-agent", file: "lessons/0001-from-autocomplete-to-agent.html", title: "From Autocomplete to Autonomous Agent", topic: "Agent Evolution", anim: "Generic" },
  { n: 2, id: "core-agent-loop", file: "lessons/0002-core-agent-loop.html", title: "The Core Agent Loop: Read, Plan, Act, Observe", topic: "Agent Loop", anim: "Generic" },
  { n: 3, id: "reading-the-repository", file: "lessons/0003-reading-the-repository.html", title: "Reading the Repository: File Tree, Grep, Semantic Search", topic: "Code Navigation", anim: "Generic" },
  { n: 4, id: "tool-calling-edits-terminals", file: "lessons/0004-tool-calling-edits-terminals.html", title: "Tool Calling: Editing Files and Running Terminals", topic: "Tool Execution", anim: "Generic" },
  { n: 5, id: "working-memory-vs-history", file: "lessons/0005-working-memory-vs-history.html", title: "Working Memory vs Conversation History", topic: "Agent Memory", anim: "Generic" },
  { n: 6, id: "context-exhaustion-and-compaction", file: "lessons/0006-context-exhaustion-and-compaction.html", title: "Context Window Exhaustion and Compaction", topic: "Context Budget", anim: "Generic" },
  { n: 7, id: "error-recovery-loops", file: "lessons/0007-error-recovery-loops.html", title: "Error Recovery Loops: When the Agent Breaks the Build", topic: "Error Recovery", anim: "Generic" },
  { n: 8, id: "human-in-the-loop-steering", file: "lessons/0008-human-in-the-loop-steering.html", title: "Human-in-the-Loop: Guiding and Steering the Agent", topic: "Collaboration", anim: "Generic" }
];

/* ============================================================
   How AI Coding Agents Work — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "agents", title: "Agents & Agency",
    terms: [
      { term: "AI Coding Agent", def: "A model used in a loop with tools, such as reading files, editing and running commands, that reacts to the results.", lesson: 1, tags: ["ai","agents"] },
      { term: "ReAct Pattern", def: "A method from a 2022 research paper in which a model alternates written reasoning with actions.", lesson: 2, tags: ["ai","patterns"] },
      { term: "Agency", def: "How far a system chooses its own steps and tool use instead of following a fixed, coded path.", lesson: 1, tags: ["ai","theory"] }
    ]
  },
  {
    id: "tools", title: "Tools & Execution",
    terms: [
      { term: "Tool Calling", def: "The model emits a structured request naming a tool and its arguments; the program or provider runs it and returns the result.", lesson: 4, tags: ["ai","tools"] },
      { term: "Exact String Replacement", def: "An edit that gives old and new text, where the old text must match exactly one place.", lesson: 4, tags: ["ai","editing"] },
      { term: "Lexical Search", def: "Searching files for exact text or a pattern, for example with grep.", lesson: 3, tags: ["ai","search"] }
    ]
  },
  {
    id: "memory", title: "Memory & Context",
    terms: [
      { term: "Working Memory", def: "Notes for the current task, such as a to-do list: what is done, next and decided.", lesson: 5, tags: ["ai","memory"] },
      { term: "Persistent Memory", def: "Files such as CLAUDE.md or AGENTS.md that are loaded in new sessions. Guidance, not enforcement.", lesson: 5, tags: ["ai","memory"] },
      { term: "Context Compaction", def: "Summarizing or clearing parts of a long conversation to free room in the context window.", lesson: 6, tags: ["ai","context"] }
    ]
  },
  {
    id: "reliability", title: "Reliability & Steering",
    terms: [
      { term: "Agent Thrashing", def: "Repeated edits that keep failing in the same ways without new information.", lesson: 7, tags: ["ai","debugging"] },
      { term: "Circuit Breaker", def: "A rule that stops a repair loop, for example when the same error repeats, so that something can change.", lesson: 7, tags: ["ai","safety"] },
      { term: "Human-in-the-Loop", def: "A person sets the goal and limits, approves risky actions and reviews the diff.", lesson: 8, tags: ["ai","collaboration"] }
    ]
  }
];
