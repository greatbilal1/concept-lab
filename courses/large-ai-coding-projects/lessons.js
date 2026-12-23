/* ============================================================
   Managing Large AI Coding Projects — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "danger-of-vague-prompts-large-projects", file: "lessons/0001-danger-of-vague-prompts-large-projects.html", title: "The Danger of Vague Prompts on Large Projects", topic: "Large Projects", anim: "Generic" },
  { n: 2, id: "hierarchical-planning-milestones", file: "lessons/0002-hierarchical-planning-milestones.html", title: "Hierarchical Planning: Milestones, Tasks, and Steps", topic: "Hierarchical Planning", anim: "Generic" },
  { n: 3, id: "working-trees-stashes-branching", file: "lessons/0003-working-trees-stashes-branching.html", title: "Managing Working Trees, Stashes, and Branching Strategies", topic: "Git Branching", anim: "Generic" },
  { n: 4, id: "checkpoint-driven-development", file: "lessons/0004-checkpoint-driven-development.html", title: "Checkpoint-Driven Development: Save Points and Reverts", topic: "Checkpoints", anim: "Generic" },
  { n: 5, id: "managing-context-resets", file: "lessons/0005-managing-context-resets.html", title: "Managing Context Resets Across Long Multi-Day Tasks", topic: "Context Resets", anim: "Generic" },
  { n: 6, id: "parallel-agent-workflows", file: "lessons/0006-parallel-agent-workflows.html", title: "Parallel Agent Workflows and Work Breakdown", topic: "Parallel Workflows", anim: "Generic" },
  { n: 7, id: "ci-as-source-of-truth", file: "lessons/0007-ci-as-source-of-truth.html", title: "Continuous Integration as the Source of Truth", topic: "CI Truth", anim: "Generic" },
  { n: 8, id: "when-to-take-the-wheel", file: "lessons/0008-when-to-take-the-wheel.html", title: "Knowing When to Take the Wheel and Code by Hand", topic: "Human Craft", anim: "Generic" }
];

/* ============================================================
   Managing Large AI Coding Projects — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "planning", title: "Planning & Scale",
    terms: [
      { term: "Hierarchical Planning", def: "Planning in three sizes: milestones you could show a user, tasks you can check and commit, and steps inside a task.", lesson: 2, tags: ["planning","scale"] },
      { term: "Milestone-Driven Execution", def: "Working through one checked piece at a time so a wrong guess is caught before more is built on it.", lesson: 1, tags: ["methodology","scale"] },
      { term: "Compounding Error", def: "A wrong result being built on by later steps. If steps fail independently and nothing is checked, the chance of a clean run shrinks with each step.", lesson: 1, tags: ["ai","math"] }
    ]
  },
  {
    id: "git", title: "Git & Isolation",
    terms: [
      { term: "Git Worktree", def: "An extra folder attached to the same repository, with its own checked-out files and branch.", lesson: 3, tags: ["git","tooling"] },
      { term: "Checkpoint Development", def: "Committing a state that passes its check before a risky change, so there is a known place to return to.", lesson: 4, tags: ["git","safety"] },
      { term: "Ripcord Revert", def: "git reset --hard HEAD for tracked files, then git clean for untracked ones. Uncommitted work is lost, so preview with git clean -nd.", lesson: 4, tags: ["git","workflow"] }
    ]
  },
  {
    id: "lifecycle", title: "Lifecycle & State",
    terms: [
      { term: "Context Reset", def: "Starting a fresh session with a short written handoff in place of the old conversation.", lesson: 5, tags: ["context","workflow"] },
      { term: "Parallel Agent Workflow", def: "Several agents working at once, each in its own worktree, on tasks that change different files.", lesson: 6, tags: ["agents","concurrency"] },
      { term: "Pre-Committed Contract", def: "The shared names, types and units, committed before parallel branches are made.", lesson: 6, tags: ["contracts","architecture"] }
    ]
  },
  {
    id: "governance", title: "Truth & Craftsmanship",
    terms: [
      { term: "Source of Truth", def: "The shared CI run whose verdict says whether committed code passes the checks you wrote.", lesson: 7, tags: ["ci","quality"] },
      { term: "Prompt Stubbornness", def: "Repeating a correction that has already failed instead of clearing the session or writing the fix.", lesson: 8, tags: ["workflow","craft"] },
      { term: "Two-Correction Signal", def: "After the same correction fails twice, stop: clear and re-ask with what you learned, or type the fix yourself.", lesson: 8, tags: ["workflow","heuristics"] }
    ]
  }
];
