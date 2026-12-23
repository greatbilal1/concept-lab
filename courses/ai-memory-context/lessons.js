/* ============================================================
   AI Memory & Context Management — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "stateless-nature-of-llms", file: "lessons/0001-stateless-nature-of-llms.html", title: "The Stateless Nature of LLMs: Why Models Forget", topic: "Stateless Nature", anim: "Generic" },
  { n: 2, id: "short-term-vs-long-term-memory", file: "lessons/0002-short-term-vs-long-term-memory.html", title: "Short-Term vs Long-Term Memory Architecture", topic: "Memory Types", anim: "Generic" },
  { n: 3, id: "conversation-buffers-windows-fifo", file: "lessons/0003-conversation-buffers-windows-fifo.html", title: "Conversation Buffers, Windows, and FIFO Truncation", topic: "Buffer Management", anim: "Generic" },
  { n: 4, id: "rolling-summarization-checkpoints", file: "lessons/0004-rolling-summarization-checkpoints.html", title: "Rolling Summarization and Checkpoint Memory", topic: "Summarization", anim: "Generic" },
  { n: 5, id: "external-entity-semantic-memory", file: "lessons/0005-external-entity-semantic-memory.html", title: "External Entity and Semantic Memory (Vector Stores)", topic: "Semantic Memory", anim: "Generic" },
  { n: 6, id: "working-memory-scratchpad-state", file: "lessons/0006-working-memory-scratchpad-state.html", title: "Working Memory and Scratchpad State Management", topic: "Scratchpads", anim: "Generic" },
  { n: 7, id: "memory-retrieval-runtime-injection", file: "lessons/0007-memory-retrieval-runtime-injection.html", title: "Memory Retrieval: Re-Injecting Facts at Runtime", topic: "Memory Injection", anim: "Generic" },
  { n: 8, id: "memory-hygiene-forgetting-privacy", file: "lessons/0008-memory-hygiene-forgetting-privacy.html", title: "Memory Hygiene, Forgetting, and Privacy Compliance", topic: "Memory Governance", anim: "Generic" }
];

/* ============================================================
   AI Memory & Context Management — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "nature", title: "Stateless Physics & Architecture",
    terms: [
      { term: "Stateless Model", def: "A request is answered from what it contains. By default the Claude Messages API keeps no conversation between requests.", lesson: 1, tags: ["ai","architecture"] },
      { term: "Short-Term Memory", def: "Memory of one conversation (thread), usually its messages.", lesson: 2, tags: ["memory","context"] },
      { term: "Long-Term Memory", def: "Information saved across conversations, filed under something like a user ID.", lesson: 2, tags: ["memory","storage"] }
    ]
  },
  {
    id: "buffers", title: "Buffers & Summarization",
    terms: [
      { term: "Sliding Window", def: "Sending only the newest messages that fit a budget; the oldest drop out first.", lesson: 3, tags: ["context","buffers"] },
      { term: "Rolling Summarization", def: "Folding older turns into the previous summary and sending that with the recent turns.", lesson: 4, tags: ["context","summaries"] },
      { term: "System Prompt Pinning", def: "Always sending the system text and counting it against the budget before adding history.", lesson: 3, tags: ["prompting","safety"] }
    ]
  },
  {
    id: "entities", title: "Entities & Working State",
    terms: [
      { term: "Semantic Entity Memory", def: "Stored facts about a user or thing, as one updated profile or a collection of small memories.", lesson: 5, tags: ["memory","vectors"] },
      { term: "Working Memory Scratchpad", def: "A short note of goal, progress and next step, kept outside the messages and added to each request.", lesson: 6, tags: ["agents","working-memory"] },
      { term: "Memory Reconciliation", def: "Deciding whether a new fact adds to stored memory or replaces an old one.", lesson: 5, tags: ["memory","hygiene"] }
    ]
  },
  {
    id: "governance", title: "Governance & Privacy",
    terms: [
      { term: "Right to be Forgotten", def: "GDPR Article 17: erasure of personal data without undue delay on listed grounds, with exceptions.", lesson: 8, tags: ["compliance","privacy"] },
      { term: "Memory TTL", def: "An expiry time on a memory. Expired items must be filtered out and then removed.", lesson: 8, tags: ["storage","hygiene"] },
      { term: "PII Scrubbing", def: "Removing personal or secret data before it is saved. Pattern filters can miss things.", lesson: 8, tags: ["security","privacy"] }
    ]
  }
];
