/* ============================================================
   CI/CD & Automated Deployment — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "philosophy-continuous-delivery", file: "lessons/0001-philosophy-continuous-delivery.html", title: "The Philosophy of Continuous Delivery: Ship Small, Ship Often", topic: "CD Philosophy", anim: "Generic" },
  { n: 2, id: "github-actions-core-concepts", file: "lessons/0002-github-actions-core-concepts.html", title: "GitHub Actions Core Concepts: Workflows, Jobs, and Steps", topic: "GitHub Actions", anim: "Generic" },
  { n: 3, id: "automated-testing-linting-gates", file: "lessons/0003-automated-testing-linting-gates.html", title: "Automated Testing & Linting Gates in CI", topic: "CI Quality Gates", anim: "Generic" },
  { n: 4, id: "matrix-builds-cross-platform-testing", file: "lessons/0004-matrix-builds-cross-platform-testing.html", title: "Matrix Builds and Cross-Platform Testing", topic: "Matrix Builds", anim: "Generic" },
  { n: 5, id: "artifacts-dependency-caching-acceleration", file: "lessons/0005-artifacts-dependency-caching-acceleration.html", title: "Artifacts, Dependency Caching, and Pipeline Acceleration", topic: "Pipeline Acceleration", anim: "Generic" },
  { n: 6, id: "cd-strategies-blue-green-canary", file: "lessons/0006-cd-strategies-blue-green-canary.html", title: "CD Strategies: Blue-Green Deployments and Canary Releases", topic: "Deployment Strategies", anim: "Generic" },
  { n: 7, id: "infrastructure-as-code-iac-gitops", file: "lessons/0007-infrastructure-as-code-iac-gitops.html", title: "Infrastructure as Code (IaC) and GitOps Principles", topic: "IaC & GitOps", anim: "Generic" },
  { n: 8, id: "building-automated-cicd-pipeline", file: "lessons/0008-building-automated-cicd-pipeline.html", title: "Building an End-to-End Automated CI/CD Pipeline", topic: "CI/CD Pipeline", anim: "Generic" }
];

/* ============================================================
   CI/CD & Automated Deployment — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "cd-foundations", title: "Continuous Delivery & Actions",
    terms: [
      { term: "Continuous Delivery", def: "Building software so that it can be released to production at any time.", lesson: 1, tags: ["cicd","devops"] },
      { term: "Trunk-Based Development", def: "Each developer works in small batches and merges into the main branch at least once a day.", lesson: 1, tags: ["git","branching"] },
      { term: "GitHub Actions", def: "GitHub's automation: a workflow runs jobs, made of steps, when an event happens.", lesson: 2, tags: ["tools","actions"] }
    ]
  },
  {
    id: "gates-testing", title: "Gates & Matrix",
    terms: [
      { term: "Quality Gate", def: "An automated check whose non-zero exit code stops the pipeline.", lesson: 3, tags: ["quality","gates"] },
      { term: "Branch Protection Rule", def: "Repository settings that can require passing status checks or reviews before a branch changes.", as: ["status checks"], lesson: 3, tags: ["github","governance"] },
      { term: "Matrix Build", def: "One job definition run once for each combination of listed values, such as system and version.", lesson: 4, tags: ["testing","matrix"] }
    ]
  },
  {
    id: "optimization-deploy", title: "Optimization & Deployments",
    terms: [
      { term: "Dependency Caching", def: "Keeping downloaded packages between runs, found by a key, to save time.", lesson: 5, tags: ["performance","caching"] },
      { term: "Blue-Green Deployment", def: "Two alike production environments; a router switches traffic from the live one to the updated one.", lesson: 6, tags: ["deploy","bluegreen"] },
      { term: "Canary Release", def: "Sending a new version to a small share of users first, then widening while you watch.", lesson: 6, tags: ["deploy","canary"] }
    ]
  },
  {
    id: "iac-gitops", title: "IaC & GitOps",
    terms: [
      { term: "Infrastructure as Code", def: "Describing infrastructure in version-controlled files that a tool applies.", lesson: 7, tags: ["iac","terraform"] },
      { term: "GitOps", def: "Desired state is declared and versioned in Git, pulled by agents and continuously reconciled.", lesson: 7, tags: ["gitops","argocd"] },
      { term: "Drift", def: "The difference that builds up between what is declared and what is running.", lesson: 7, tags: ["drift","cloud"] }
    ]
  }
];
