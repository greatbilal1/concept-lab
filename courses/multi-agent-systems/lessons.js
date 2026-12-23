/* ============================================================
   Multi-Agent Systems — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "why-single-agents-fail", file: "lessons/0001-why-single-agents-fail.html", title: "Why Single Agents Fail on Complex Systems", topic: "Single Agent Limits", anim: "Generic" },
  { n: 2, id: "multi-agent-topologies-router-supervisor-swarm", file: "lessons/0002-multi-agent-topologies-router-supervisor-swarm.html", title: "Multi-Agent Topologies: Router, Hierarchical, and Swarm", topic: "Topologies", anim: "Generic" },
  { n: 3, id: "role-definition-and-specialization", file: "lessons/0003-role-definition-and-specialization.html", title: "Role Definition and Agent Specialization", topic: "Specialization", anim: "Generic" },
  { n: 4, id: "agent-handoffs-communication-protocols", file: "lessons/0004-agent-handoffs-communication-protocols.html", title: "Agent Handoffs and Communication Protocols", topic: "Agent Handoffs", anim: "Generic" },
  { n: 5, id: "shared-state-blackboard-isolated-state", file: "lessons/0005-shared-state-blackboard-isolated-state.html", title: "Shared State, Blackboard Architecture, and Isolated State", topic: "Shared State", anim: "Generic" },
  { n: 6, id: "conflict-resolution-voting-consensus", file: "lessons/0006-conflict-resolution-voting-consensus.html", title: "Conflict Resolution, Voting, and Consensus Mechanisms", topic: "Consensus", anim: "Generic" },
  { n: 7, id: "coordination-overhead-cost-multiplication", file: "lessons/0007-coordination-overhead-cost-multiplication.html", title: "Coordination Overhead and Cost Multiplication", topic: "Coordination Costs", anim: "Generic" },
  { n: 8, id: "orchestrating-swarms-langgraph-autogen", file: "lessons/0008-orchestrating-swarms-langgraph-autogen.html", title: "Orchestrating Multi-Agent Swarms with LangGraph and AutoGen", topic: "Frameworks & Swarms", anim: "Generic" }
];

/* ============================================================
   Multi-Agent Systems — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "topologies", title: "Topologies & Architecture",
    terms: [
      { term: "Multi-Agent System", def: "Several agents, each with its own role, instructions or tools, working on one job.", lesson: 1, tags: ["agents","multi-agent"] },
      { term: "Supervisor Topology", def: "A central agent that calls specialist agents and combines their results. All routing passes through it.", lesson: 2, tags: ["architecture","hierarchical"] },
      { term: "Swarm Topology", def: "A design with no central planner: the active agent decides when to hand control to another.", lesson: 2, tags: ["architecture","swarms"] }
    ]
  },
  {
    id: "specialization", title: "Specialization & Handoffs",
    terms: [
      { term: "Tool Interference", def: "Picking the wrong tool because an agent has many tools with overlapping descriptions.", lesson: 1, tags: ["tools","pitfalls"] },
      { term: "Structured Handoff", def: "Passing work on as a record with named fields, checked before the receiver uses it.", lesson: 4, tags: ["protocols","handoffs"] },
      { term: "Telephone Game", def: "Detail lost or changed each time information is retold from one agent to the next.", lesson: 4, tags: ["communication","pitfalls"] }
    ]
  },
  {
    id: "state-consensus", title: "State & Consensus",
    terms: [
      { term: "Blackboard Pattern", def: "A common store that specialists read and add to, with a control part that decides who acts next.", lesson: 5, tags: ["memory","patterns"] },
      { term: "Multi-Agent Debate", def: "Model instances propose answers, read each other's and revise over rounds. Agreement is not proof.", lesson: 6, tags: ["consensus","reasoning"] },
      { term: "Arbitrator Agent", def: "An agent, or a person, given the final say when others disagree.", lesson: 6, tags: ["governance","consensus"] }
    ]
  },
  {
    id: "orchestration", title: "Orchestration & Economics",
    terms: [
      { term: "Coordination Tax", def: "The extra tokens and time spent planning, briefing and merging between agents.", lesson: 7, tags: ["economics","latency"] },
      { term: "LangGraph", def: "A framework that runs a program as a graph of nodes and edges over shared state, with optional checkpoints.", lesson: 8, tags: ["frameworks","tools"] },
      { term: "Conditional Edge", def: "A graph edge that looks at the state to choose which node runs next.", lesson: 8, tags: ["langgraph","routing"] }
    ]
  }
];
