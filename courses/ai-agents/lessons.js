/* ============================================================
   AI Agents & Agent Loops — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "from-chatbot-to-agent", file: "lessons/0001-from-chatbot-to-agent.html", title: "From Chatbot to Agent: The Autonomy Spectrum", topic: "Agent Spectrum", anim: "Generic" },
  { n: 2, id: "core-agent-loop-goal-plan-act-observe", file: "lessons/0002-core-agent-loop-goal-plan-act-observe.html", title: "The Core Agent Loop: Goal, Plan, Act, Observe", topic: "Agent Loop", anim: "Generic" },
  { n: 3, id: "planning-and-task-decomposition", file: "lessons/0003-planning-and-task-decomposition.html", title: "Planning and Task Decomposition: ReAct and Plan-and-Solve", topic: "Task Decomposition", anim: "Generic" },
  { n: 4, id: "tool-orchestration-environment-execution", file: "lessons/0004-tool-orchestration-environment-execution.html", title: "Tool Orchestration and Environment Execution", topic: "Tool Orchestration", anim: "Generic" },
  { n: 5, id: "state-management-agent-working-memory", file: "lessons/0005-state-management-agent-working-memory.html", title: "State Management and Agent Working Memory", topic: "State Management", anim: "Generic" },
  { n: 6, id: "self-correction-circuit-breakers", file: "lessons/0006-self-correction-circuit-breakers.html", title: "Self-Correction, Error Recovery, and Circuit Breakers", topic: "Error Recovery", anim: "Generic" },
  { n: 7, id: "human-in-the-loop-approval-gates", file: "lessons/0007-human-in-the-loop-approval-gates.html", title: "Human-in-the-Loop Approval and Steering Gates", topic: "Human-in-the-Loop", anim: "Generic" },
  { n: 8, id: "building-autonomous-production-agent", file: "lessons/0008-building-autonomous-production-agent.html", title: "Building an Autonomous Production Agent", topic: "Production Agent", anim: "Generic" }
];

/* ============================================================
   AI Agents & Agent Loops — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "autonomy", title: "Autonomy & Loops",
    terms: [
      { term: "AI Agent", def: "A system in which the model chooses its own next steps and tools to reach a goal.", as: ["agent"], lesson: 1, tags: ["agents","architecture"] },
      { term: "ReAct Loop", def: "A pattern that interleaves reasoning, an action and the observation it produces.", as: ["ReAct"], lesson: 2, tags: ["agents","patterns"] },
      { term: "Agency", def: "How much of the choice of what to do next is left to the model rather than fixed in code.", as: ["decides"], lesson: 1, tags: ["theory","agents"] }
    ]
  },
  {
    id: "planning", title: "Planning & Orchestration",
    terms: [
      { term: "Plan-and-Solve", def: "A prompting method that asks a model to plan the subtasks first, then carry them out.", lesson: 3, tags: ["planning","agents"] },
      { term: "Tool Registry", def: "A table mapping each allowed tool name to its function and expected arguments.", lesson: 4, tags: ["tools","architecture"] },
      { term: "Replanning", def: "Changing the plan when a step's result shows that it no longer fits.", lesson: 3, tags: ["planning","adaptation"] }
    ]
  },
  {
    id: "state", title: "State & Recovery",
    terms: [
      { term: "Agent State", def: "The data the next step depends on: history, facts found and actions already done.", as: ["State"], lesson: 5, tags: ["state","langgraph"] },
      { term: "Checkpoint", def: "A saved copy of the state from which a run can continue.", lesson: 5, tags: ["persistence","databases"] },
      { term: "Circuit Breaker", def: "Code outside the model that ends a run on a turn limit, repeated call or error streak.", lesson: 6, tags: ["safety","limits"] }
    ]
  },
  {
    id: "collaboration", title: "Safety & Human Gates",
    terms: [
      { term: "Interruptibility", def: "The ability to pause a run, save it and resume it with a decision.", as: ["interrupt","pause"], lesson: 7, tags: ["governance","safety"] },
      { term: "Confirmation Gate", def: "A check that holds a risky tool call until a person approves that exact call.", lesson: 7, tags: ["security","governance"] },
      { term: "Thrashing", def: "Repeating moves that do not fix the cause of a failure.", as: ["repeats"], lesson: 6, tags: ["debugging","pitfalls"] }
    ]
  }
];
