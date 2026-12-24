/* ============================================================
   Distributed Systems & Scalability — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "reality-distributed-systems-fallacies", file: "lessons/0001-reality-distributed-systems-fallacies.html", title: "The Reality of Distributed Systems: Network Fallacies and Partial Failure", topic: "Network Fallacies", anim: "Generic" },
  { n: 2, id: "cap-theorem-and-pacelc", file: "lessons/0002-cap-theorem-and-pacelc.html", title: "The CAP Theorem and PACELC: Consistency vs Availability", topic: "CAP & PACELC", anim: "Generic" },
  { n: 3, id: "consensus-algorithms-raft-paxos", file: "lessons/0003-consensus-algorithms-raft-paxos.html", title: "Consensus Algorithms: Paxos, Raft, and Distributed State Machines", topic: "Consensus & Raft", anim: "Generic" },
  { n: 4, id: "data-partitioning-consistent-hashing", file: "lessons/0004-data-partitioning-consistent-hashing.html", title: "Data Partitioning and Consistent Hashing", topic: "Consistent Hashing", anim: "Generic" },
  { n: 5, id: "replication-single-multi-leaderless", file: "lessons/0005-replication-single-multi-leaderless.html", title: "Replication Strategies: Single-Leader, Multi-Leader, and Leaderless", topic: "Replication", anim: "Generic" },
  { n: 6, id: "distributed-transactions-2pc-saga-pattern", file: "lessons/0006-distributed-transactions-2pc-saga-pattern.html", title: "Distributed Transactions: Two-Phase Commit (2PC) and the Saga Pattern", topic: "Distributed Transactions", anim: "Generic" },
  { n: 7, id: "eventual-consistency-vector-clocks-crdts", file: "lessons/0007-eventual-consistency-vector-clocks-crdts.html", title: "Eventual Consistency, Vector Clocks, and CRDTs", topic: "Eventual Consistency", anim: "Generic" },
  { n: 8, id: "engineering-resilient-distributed-systems", file: "lessons/0008-engineering-resilient-distributed-systems.html", title: "Engineering Resilient Distributed Systems", topic: "Distributed Systems Synthesis", anim: "Generic" }
];

/* ============================================================
   Distributed Systems & Scalability — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "fallacies-cap", title: "Fallacies & CAP",
    terms: [
      { term: "Partial Failure", def: "Some parts of a system fail or go silent while others keep working, so the survivors must act without knowing what happened.", lesson: 1, tags: ["distributed","failures"] },
      { term: "CAP Theorem", def: "During a network partition a replicated store cannot stay both consistent and available.", lesson: 2, tags: ["theory","cap"] },
      { term: "PACELC Theorem", def: "If there is a Partition, trade Availability against Consistency; Else, trade Latency against Consistency (Abadi).", as: ["PACELC"], lesson: 2, tags: ["theory","pacelc"] }
    ]
  },
  {
    id: "consensus-partition", title: "Consensus & Hashing",
    terms: [
      { term: "Raft Consensus", def: "A consensus algorithm in which a majority elects a leader per term and the leader replicates a log to followers.", as: ["Raft"], lesson: 3, tags: ["consensus","raft"] },
      { term: "Split-Brain", def: "Two nodes each believe they are in charge and both accept writes.", lesson: 3, tags: ["failures","splitbrain"] },
      { term: "Consistent Hashing", def: "Hashing servers and keys onto a ring, each key going to the next server clockwise, so adding or removing a server moves only nearby keys.", lesson: 4, tags: ["scaling","hashing"] }
    ]
  },
  {
    id: "replication-tx", title: "Replication & Sagas",
    terms: [
      { term: "Quorum (W + R > N)", def: "With N replicas, W write acknowledgements and R read answers, R + W > N makes the two sets share a replica.", lesson: 5, tags: ["replication","quorum"] },
      { term: "Saga Pattern", def: "A long transaction split into local transactions that commit one by one; if a step fails, completed steps are compensated.", lesson: 6, tags: ["transactions","sagas"] },
      { term: "Compensating Transaction", def: "A new transaction that counteracts a committed step in meaning, such as a refund; it does not necessarily restore the old state.", lesson: 6, tags: ["transactions","rollback"] }
    ]
  },
  {
    id: "causality", title: "Causality & CRDTs",
    terms: [
      { term: "Happened before", def: "The ordering of events by what could have influenced what, not by clock time.", lesson: 7, tags: ["time","clocks"] },
      { term: "Vector Clock", def: "One counter per node, used to tell whether one version descends from another or the two are concurrent.", lesson: 7, tags: ["time","causality"] },
      { term: "CRDT", def: "Conflict-free replicated data type: replicas accept updates independently and reach the same state once they have the same updates.", lesson: 7, tags: ["crdt","concurrency"] }
    ]
  }
];
