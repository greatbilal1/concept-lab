/* ============================================================
   Cybersecurity Fundamentals — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "thinking-like-an-attacker", file: "lessons/0001-thinking-like-an-attacker.html", title: "Thinking Like an Attacker: The Threat Landscape", topic: "Attacker Mindset", anim: "Generic" },
  { n: 2, id: "the-cia-triad-foundations", file: "lessons/0002-the-cia-triad-foundations.html", title: "The CIA Triad: Confidentiality, Integrity, Availability", topic: "CIA Triad", anim: "Generic" },
  { n: 3, id: "threat-modeling-stride-attack-trees", file: "lessons/0003-threat-modeling-stride-attack-trees.html", title: "Threat Modeling with STRIDE and Attack Trees", topic: "Threat Modeling", anim: "Generic" },
  { n: 4, id: "authentication-vs-authorization-rbac-abac", file: "lessons/0004-authentication-vs-authorization-rbac-abac.html", title: "Authentication vs Authorization and Access Control (RBAC, ABAC)", topic: "Auth & Access", anim: "Generic" },
  { n: 5, id: "cryptography-primitives-hashing-encryption", file: "lessons/0005-cryptography-primitives-hashing-encryption.html", title: "Cryptography Primitives: Hashing, Symmetric & Asymmetric Encryption", topic: "Crypto Primitives", anim: "Generic" },
  { n: 6, id: "network-security-firewalls-tls-zero-trust", file: "lessons/0006-network-security-firewalls-tls-zero-trust.html", title: "Network Security Fundamentals: Firewalls, TLS, and Zero Trust", topic: "Network Security", anim: "Generic" },
  { n: 7, id: "defense-in-depth-layered-security", file: "lessons/0007-defense-in-depth-layered-security.html", title: "Defense in Depth: Layered Security Architecture", topic: "Defense in Depth", anim: "Generic" },
  { n: 8, id: "conducting-comprehensive-security-audit", file: "lessons/0008-conducting-comprehensive-security-audit.html", title: "Conducting a Comprehensive Security Audit", topic: "Security Audit", anim: "Generic" }
];

/* ============================================================
   Cybersecurity Fundamentals — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "fundamentals", title: "Mindset & CIA Triad",
    terms: [
      { term: "Attack Surface", def: "All the paths for data and commands into and out of a system, the code protecting them, and the valuable data inside.", lesson: 1, tags: ["security","surface"] },
      { term: "CIA Triad", def: "Three properties to protect: confidentiality, integrity and availability.", lesson: 2, tags: ["foundations","cia"] },
      { term: "Confidentiality", def: "Keeping authorised restrictions on who can access or disclose information.", lesson: 2, tags: ["privacy","encryption"] }
    ]
  },
  {
    id: "threat-models", title: "STRIDE & Access",
    terms: [
      { term: "STRIDE", def: "Threat prompts from Microsoft: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege.", lesson: 3, tags: ["modeling","stride"] },
      { term: "Authentication", def: "Verifying who someone is.", lesson: 4, tags: ["auth","identity"] },
      { term: "Authorization", def: "Verifying that a requested action is approved for that identity.", lesson: 4, tags: ["auth","permissions"] }
    ]
  },
  {
    id: "crypto", title: "Cryptographic Primitives",
    terms: [
      { term: "Argon2id", def: "A slow, memory-hard password hashing function, OWASP's first choice for storing passwords.", lesson: 5, tags: ["crypto","passwords"] },
      { term: "Symmetric Encryption", def: "Encryption where one secret key both encrypts and decrypts, such as AES.", lesson: 5, tags: ["crypto","symmetric"] },
      { term: "Asymmetric Cryptography", def: "Cryptography with a public and private key pair, used for signatures and for encrypting to a recipient.", lesson: 5, tags: ["crypto","asymmetric"] }
    ]
  },
  {
    id: "network-defense", title: "Network & Defense in Depth",
    terms: [
      { term: "Zero Trust", def: "Granting no trust based only on network location or ownership; authenticate and authorise before access.", lesson: 6, tags: ["network","zerotrust"] },
      { term: "Mutual TLS (mTLS)", def: "TLS where the client presents a certificate as well as the server.", lesson: 6, tags: ["network","tls"] },
      { term: "Defense in Depth", def: "Varied barriers across several layers, so one failure is not the whole story.", lesson: 7, tags: ["architecture","defense"] }
    ]
  }
];
