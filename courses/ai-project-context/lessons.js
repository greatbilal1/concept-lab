/* ============================================================
   Giving AI Agents the Right Project Context — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "why-agents-hallucinate-conventions", file: "lessons/0001-why-agents-hallucinate-conventions.html", title: "Why Agents Hallucinate Conventions", topic: "Conventions", anim: "Generic" },
  { n: 2, id: "agent-instructions-files", file: "lessons/0002-agent-instructions-files.html", title: "Agent Instructions Files (.cursorrules, copilot-instructions.md)", topic: "Instructions Files", anim: "Generic" },
  { n: 3, id: "adrs-as-agent-context", file: "lessons/0003-adrs-as-agent-context.html", title: "Architecture Decision Records (ADRs) as Agent Context", topic: "ADRs", anim: "Generic" },
  { n: 4, id: "providing-golden-code-examples", file: "lessons/0004-providing-golden-code-examples.html", title: "Providing Golden Code Examples", topic: "Golden Examples", anim: "Generic" },
  { n: 5, id: "repo-maps-and-architecture-guides", file: "lessons/0005-repo-maps-and-architecture-guides.html", title: "Repository Maps and Architecture Guides", topic: "Repo Maps", anim: "Generic" },
  { n: 6, id: "tool-definitions-and-scripts", file: "lessons/0006-tool-definitions-and-scripts.html", title: "Tool Definitions and Workflow Scripts", topic: "Tooling & Scripts", anim: "Generic" },
  { n: 7, id: "keeping-context-fresh-and-concise", file: "lessons/0007-keeping-context-fresh-and-concise.html", title: "Keeping Project Context Fresh and Concise", topic: "Context Maintenance", anim: "Generic" },
  { n: 8, id: "testing-agent-alignment", file: "lessons/0008-testing-agent-alignment.html", title: "Testing Agent Alignment with Project Standards", topic: "Alignment Audits", anim: "Generic" }
];

/* ============================================================
   Giving AI Agents the Right Project Context — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "conventions", title: "Conventions & Drift",
    terms: [
      { term: "Convention Guessing", def: "Filling a gap in context with a common pattern instead of the project's own choice.", as: ["convention"], lesson: 1, tags: ["ai","conventions"] },
      { term: "Instruction File", def: "A file in the repository, such as AGENTS.md or CLAUDE.md, that a coding tool adds to context automatically. It guides but does not enforce.", lesson: 2, tags: ["ai","config"] },
      { term: "Architectural Drift", def: "The gradual loss of a consistent style as odd patterns get added and then copied.", lesson: 1, tags: ["architecture","quality"] }
    ]
  },
  {
    id: "records", title: "ADRs & Knowledge",
    terms: [
      { term: "Architecture Decision Record", def: "A short file recording one significant decision: title, context, decision, status and consequences.", lesson: 3, tags: ["architecture","docs"] },
      { term: "Golden File", def: "A current, tested file in the repository that you name as the pattern to copy.", lesson: 4, tags: ["architecture","patterns"] },
      { term: "Golden Pair", def: "A golden file together with its test file.", lesson: 4, tags: ["testing","patterns"] }
    ]
  },
  {
    id: "mapping", title: "Mapping & Tooling",
    terms: [
      { term: "Repository Map", def: "A few lines saying what each folder is for and which may import which.", lesson: 5, tags: ["architecture","navigation"] },
      { term: "Dependency Direction Invariant", def: "A rule about which part of the code may import which, for example domain/ never imports storage/.", lesson: 5, tags: ["architecture","invariants"] },
      { term: "Workflow Script", def: "A single named command that wraps the flags and steps of a routine task.", lesson: 6, tags: ["devops","tooling"] }
    ]
  },
  {
    id: "maintenance", title: "Maintenance & Auditing",
    terms: [
      { term: "Instruction Pruning", def: "Removing lines the agent could work out itself, or whose removal would change nothing.", lesson: 7, tags: ["context","maintenance"] },
      { term: "Alignment Audit", def: "Running fixed tasks and checking the agent's output against project rules, with and without a change.", lesson: 8, tags: ["ai","evals"] },
      { term: "One-Command Verification", def: "One command that runs all checks and reports pass or fail.", as: ["one command"], lesson: 6, tags: ["ci","testing"] }
    ]
  }
];
