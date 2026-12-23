/* ============================================================
   Secrets, Credentials & Identity — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-secrets-crisis-hardcoded-keys", file: "lessons/0001-the-secrets-crisis-hardcoded-keys.html", title: "The Secrets Crisis: Hardcoded Keys and Leaked Credentials", topic: "Secrets Crisis", anim: "Generic" },
  { n: 2, id: "env-vars-vs-secret-managers-vault", file: "lessons/0002-env-vars-vs-secret-managers-vault.html", title: "Environment Variables vs Dedicated Secret Managers", topic: "Secret Managers", anim: "Generic" },
  { n: 3, id: "secret-rotation-ephemeral-credentials", file: "lessons/0003-secret-rotation-ephemeral-credentials.html", title: "Secret Rotation, Expiration, and Ephemeral Credentials", topic: "Ephemeral Credentials", anim: "Generic" },
  { n: 4, id: "principle-least-privilege-scoping-iam", file: "lessons/0004-principle-least-privilege-scoping-iam.html", title: "The Principle of Least Privilege: Scoping IAM Roles", topic: "Least Privilege", anim: "Generic" },
  { n: 5, id: "service-to-service-auth-mtls-oauth2", file: "lessons/0005-service-to-service-auth-mtls-oauth2.html", title: "Service-to-Service Authentication (mTLS, OAuth2 Client Credentials)", topic: "Service Identity", anim: "Generic" },
  { n: 6, id: "workload-identity-federation-irsa", file: "lessons/0006-workload-identity-federation-irsa.html", title: "Workload Identity Federation (IAM Roles for Service Accounts)", topic: "Workload Identity", anim: "Generic" },
  { n: 7, id: "automated-secret-scanning-trufflehog", file: "lessons/0007-automated-secret-scanning-trufflehog.html", title: "Automated Secret Scanning in Git (TruffleHog, Gitleaks)", topic: "Secret Scanning", anim: "Generic" },
  { n: 8, id: "engineering-zero-trust-secret-architecture", file: "lessons/0008-engineering-zero-trust-secret-architecture.html", title: "Engineering a Zero-Trust Secret and Identity Architecture", topic: "Zero-Trust Secrets", anim: "Generic" }
];

/* ============================================================
   Secrets, Credentials & Identity — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "secrets-leaks", title: "Leaks & Storage",
    terms: [
      { term: "Hardcoded Secret", def: "A password, key or token written into source code, so it is copied wherever the code goes.", lesson: 1, tags: ["secrets","git"] },
      { term: "Secret Manager", def: "A service that stores secrets, controls who may read each one and records the reads.", lesson: 2, tags: ["vault","storage"] },
      { term: "Environment Variable", def: "A named value given to a process at start. Child processes inherit it by default.", lesson: 2, tags: ["containers","security"] }
    ]
  },
  {
    id: "ephemeral-access", title: "Ephemeral Identity & IAM",
    terms: [
      { term: "Ephemeral Credentials", def: "Credentials with an end time, after which the accepting system refuses them.", lesson: 3, tags: ["tokens","ephemeral"] },
      { term: "Least Privilege", def: "Granting an identity only the permissions its task needs.", lesson: 4, tags: ["iam","governance"] },
      { term: "AWS STS", def: "AWS Security Token Service, which issues temporary credentials, for example when a role is assumed.", lesson: 3, tags: ["aws","sts"] }
    ]
  },
  {
    id: "service-federation", title: "Service Auth & Federation",
    terms: [
      { term: "Mutual TLS (mTLS)", def: "TLS in which the client also presents a certificate and proves it holds the private key.", lesson: 5, tags: ["network","mtls"] },
      { term: "OAuth2 Client Credentials", def: "A grant in which a confidential client gets an access token using only its own credentials.", lesson: 5, tags: ["oauth2","m2m"] },
      { term: "Workload Identity Federation", def: "Swapping a platform-signed identity token for temporary cloud credentials, with no stored key.", lesson: 6, tags: ["oidc","federation"] }
    ]
  },
  {
    id: "scanning", title: "Scanning & Architecture",
    terms: [
      { term: "TruffleHog", def: "A secret scanner that can check whether a found credential works by calling its provider.", lesson: 7, tags: ["tools","scanning"] },
      { term: "Gitleaks", def: "A rule-based scanner for Git history, files and input, also usable as a pre-commit hook.", lesson: 7, tags: ["tools","hooks"] },
      { term: "Zero-Trust Secret Architecture", def: "A design where network location earns no trust and each access is checked, limited and recorded.", lesson: 8, tags: ["architecture","zerotrust"] }
    ]
  }
];
