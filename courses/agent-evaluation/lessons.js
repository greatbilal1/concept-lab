/* ============================================================
   Agent Evaluation — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "evaluating-multi-step-agency", file: "lessons/0001-evaluating-multi-step-agency.html", title: "The Challenge of Evaluating Multi-Step Agency", topic: "Agency Evaluation", anim: "Generic" },
  { n: 2, id: "task-success-and-pass-at-k", file: "lessons/0002-task-success-and-pass-at-k.html", title: "Task Success and Pass@K Metrics", topic: "Pass@K", anim: "Generic" },
  { n: 3, id: "tool-calling-accuracy-argument-correctness", file: "lessons/0003-tool-calling-accuracy-argument-correctness.html", title: "Tool Calling Accuracy and Argument Correctness", topic: "Tool Evaluation", anim: "Generic" },
  { n: 4, id: "step-efficiency-trajectory-analysis", file: "lessons/0004-step-efficiency-trajectory-analysis.html", title: "Step Efficiency and Trajectory Analysis", topic: "Trajectory Analysis", anim: "Generic" },
  { n: 5, id: "evaluating-failure-recovery-resilience", file: "lessons/0005-evaluating-failure-recovery-resilience.html", title: "Evaluating Failure Recovery and Error Resilience", topic: "Failure Resilience", anim: "Generic" },
  { n: 6, id: "mock-environments-sandboxes-replay", file: "lessons/0006-mock-environments-sandboxes-replay.html", title: "Mock Environments, Sandboxes, and Deterministic Replay", topic: "Hermetic Sandboxes", anim: "Generic" },
  { n: 7, id: "benchmarking-agents-swe-bench", file: "lessons/0007-benchmarking-agents-swe-bench.html", title: "Benchmarking Autonomous Agents with SWE-bench", topic: "SWE-bench", anim: "Generic" },
  { n: 8, id: "building-custom-agent-eval-harness", file: "lessons/0008-building-custom-agent-eval-harness.html", title: "Building an Agent Evaluation Harness for Your Repository", topic: "Custom Agent Evals", anim: "Generic" }
];

/* ============================================================
   Agent Evaluation — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "agency-eval", title: "Agency & Trajectories",
    terms: [
      { term: "Agent Evaluation", def: "Measuring how well an agent completes tasks, by running trials and grading their outcomes and transcripts.", lesson: 1, tags: ["agents","evals"] },
      { term: "End-State Principle", def: "Grade the state of the environment when a trial ends, not the agent's account of what it did.", as: ["outcome"], lesson: 1, tags: ["methodology","evals"] },
      { term: "Trajectory Analysis", def: "Looking at the sequence of tool calls in a trial: how many, which repeated, and in what order.", lesson: 4, tags: ["agents","trajectories"] }
    ]
  },
  {
    id: "metrics-pass", title: "Pass Metrics & Tools",
    terms: [
      { term: "Pass@1", def: "The chance that a single attempt at a task succeeds, averaged over tasks.", lesson: 2, tags: ["metrics","reliability"] },
      { term: "Pass@K", def: "The chance that at least one of K attempts succeeds. Its strict counterpart, pass^K, requires all K to succeed.", lesson: 2, tags: ["metrics","sampling"] },
      { term: "Tool Selection Accuracy", def: "The share of tool calls where the agent chose an acceptable tool, scored separately from the arguments.", as: ["Tool selection"], lesson: 3, tags: ["tools","metrics"] }
    ]
  },
  {
    id: "resilience-bench", title: "Resilience & SWE-bench",
    terms: [
      { term: "Fault Injection", def: "Deliberately making a tool fail, for example with a timeout or a permission error, to see how the agent reacts.", lesson: 5, tags: ["testing","resilience"] },
      { term: "SWE-bench", def: "A benchmark of 2,294 problems built from real GitHub issues in 12 Python repositories.", lesson: 7, tags: ["benchmarks","swe-bench"] },
      { term: "Hermetic Sandbox", def: "A disposable, isolated environment that starts in the same state for every trial.", lesson: 6, tags: ["docker","sandboxes"] }
    ]
  },
  {
    id: "internal-harness", title: "Internal Harness & Operations",
    terms: [
      { term: "Internal Task Card", def: "A task written from your own work: a starting state, a request and a check on the result.", as: ["task"], lesson: 8, tags: ["internal","benchmarks"] },
      { term: "Cost-to-Solution", def: "Total spend on a task, failed trials included, divided by the number of trials that passed.", as: ["cost per solved task"], lesson: 4, tags: ["economics","metrics"] },
      { term: "Session Replay", def: "Feeding recorded tool results back to an agent to study a run without calling live services.", as: ["replay"], lesson: 6, tags: ["debugging","tooling"] }
    ]
  }
];
