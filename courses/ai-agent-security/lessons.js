/* ============================================================
   Securing AI Agents & Tools — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-autonomous-blast-radius", file: "lessons/0001-the-autonomous-blast-radius.html", title: "The Autonomous Blast Radius: When Models Can Execute Actions", topic: "Blast Radius", anim: "Generic" },
  { n: 2, id: "tool-sandboxing-containerized-execution", file: "lessons/0002-tool-sandboxing-containerized-execution.html", title: "Tool Sandboxing: Containerized Execution and Ephemeral Filesystems", topic: "Tool Sandboxing", anim: "Generic" },
  { n: 3, id: "scoping-tool-permissions-readonly-db", file: "lessons/0003-scoping-tool-permissions-readonly-db.html", title: "Scoping Tool Permissions: Read-Only Databases and Parameter Allow-Lists", topic: "Permission Scoping", anim: "Generic" },
  { n: 4, id: "network-egress-filtering-ssrf", file: "lessons/0004-network-egress-filtering-ssrf.html", title: "Network Egress Filtering: Preventing SSRF and Exfiltration", topic: "Egress Filtering", anim: "Generic" },
  { n: 5, id: "human-in-the-loop-confirmation-gates", file: "lessons/0005-human-in-the-loop-confirmation-gates.html", title: "Human-in-the-Loop Confirmation Gates for Dangerous Actions", topic: "Human Gates", anim: "Generic" },
  { n: 6, id: "prompt-injection-agentic-loops", file: "lessons/0006-prompt-injection-agentic-loops.html", title: "Prompt Injection in Agentic Loops: Hijacking Trajectories", topic: "Trajectory Hijacking", anim: "Generic" },
  { n: 7, id: "audit-logging-forensic-tracing-agents", file: "lessons/0007-audit-logging-forensic-tracing-agents.html", title: "Audit Logging and Forensic Tracing for Agentic Actions", topic: "Forensic Auditing", anim: "Generic" },
  { n: 8, id: "designing-secure-agent-environment", file: "lessons/0008-designing-secure-agent-environment.html", title: "Designing a Secure Autonomous Agent Environment", topic: "Secure Agent Architecture", anim: "Generic" }
];

/* ============================================================
   Securing AI Agents & Tools — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "blast-radius", title: "Blast Radius & Sandboxing",
    terms: [
      { term: "Autonomous Blast Radius", def: "Everything that could happen if every tool an agent holds were used in the worst way.", lesson: 1, tags: ["agents","risk"] },
      { term: "Tool Sandboxing", def: "Running a tool inside a boundary the operating system enforces, limiting files, network, privileges and resources.", lesson: 2, tags: ["sandboxing","docker"] },
      { term: "gVisor", def: "An open-source application kernel that serves a sandboxed program's system calls, adding a layer between it and the host kernel.", lesson: 2, tags: ["tools","sandboxing"] }
    ]
  },
  {
    id: "permissions-egress", title: "Permissions & Egress",
    terms: [
      { term: "Read-Only Database Role", def: "A database account granted only read access, so the database itself refuses writes.", as: ["read-only"], lesson: 3, tags: ["databases","permissions"] },
      { term: "Server-Side Request Forgery", def: "Getting a server to send a request to a place the requester could not reach directly (SSRF).", lesson: 4, tags: ["network","ssrf"] },
      { term: "Cloud Metadata IP", def: "The link-local address 169.254.169.254, where some cloud servers expose details about themselves, including temporary credentials.", as: ["metadata"], lesson: 4, tags: ["cloud","metadata"] }
    ]
  },
  {
    id: "gates-hijacking", title: "Human Gates & Loops",
    terms: [
      { term: "Confirmation Gate", def: "A pause before a high-impact action until a person approves that exact call.", lesson: 5, tags: ["governance","human"] },
      { term: "Approval Fatigue", def: "Approving without reading because too many prompts ask about harmless actions.", as: ["approval"], lesson: 5, tags: ["ux","security"] },
      { term: "Trajectory Hijacking", def: "Text read during a task, such as a web page, steering the agent's later tool calls.", lesson: 6, tags: ["attacks","trajectories"] }
    ]
  },
  {
    id: "auditing", title: "Auditing & Architecture",
    terms: [
      { term: "Goal Invariance Anchor", def: "Repeating the original task in the prompt. It may help the model stay on task but enforces nothing; code must restrict the tools.", as: ["indirect prompt injection"], lesson: 6, tags: ["defense","prompts"] },
      { term: "Hash chain", def: "Log entries that each include a hash of the previous one, so edits can be detected.", lesson: 7, tags: ["compliance","storage"] },
      { term: "Complete mediation", def: "Every access is checked, each time, with no way around the check.", lesson: 8, tags: ["architecture","systems"] }
    ]
  }
];
