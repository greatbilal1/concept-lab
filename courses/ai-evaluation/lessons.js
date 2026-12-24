/* ============================================================
   AI Evaluation & Testing — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-vibes-problem-eyeball-testing", file: "lessons/0001-the-vibes-problem-eyeball-testing.html", title: "The 'Vibes' Problem: Moving Beyond Eyeball Testing", topic: "The Vibes Problem", anim: "Generic" },
  { n: 2, id: "golden-evaluation-datasets", file: "lessons/0002-golden-evaluation-datasets.html", title: "Golden Evaluation Datasets: Curation and Diversity", topic: "Golden Datasets", anim: "Generic" },
  { n: 3, id: "deterministic-vs-model-graders", file: "lessons/0003-deterministic-vs-model-graders.html", title: "Deterministic vs Model-Based Graders", topic: "Graders", anim: "Generic" },
  { n: 4, id: "llm-as-a-judge-rubrics-biases", file: "lessons/0004-llm-as-a-judge-rubrics-biases.html", title: "LLM-as-a-Judge: Rubrics, Calibration, and Bias Mitigation", topic: "Judge Engineering", anim: "Generic" },
  { n: 5, id: "reference-based-metrics-bleu-rouge-bertscore", file: "lessons/0005-reference-based-metrics-bleu-rouge-bertscore.html", title: "Reference-Based Metrics: BLEU, ROUGE, and BERTScore", topic: "Reference Metrics", anim: "Generic" },
  { n: 6, id: "continuous-eval-ci-cd", file: "lessons/0006-continuous-eval-ci-cd.html", title: "Continuous Evaluation in CI/CD Pipelines", topic: "CI/CD Evals", anim: "Generic" },
  { n: 7, id: "ab-testing-user-feedback-ground-truth", file: "lessons/0007-ab-testing-user-feedback-ground-truth.html", title: "A/B Testing, User Feedback, and Production Ground Truth", topic: "Production Evals", anim: "Generic" },
  { n: 8, id: "building-automated-eval-harness", file: "lessons/0008-building-automated-eval-harness.html", title: "Building an Automated AI Evaluation Harness", topic: "Eval Harness", anim: "Generic" }
];

/* ============================================================
   AI Evaluation & Testing — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "vibes-datasets", title: "Vibes & Golden Datasets",
    terms: [
      { term: "Vibe-Based Testing", def: "Judging a change by trying a few questions by hand and seeing whether the answers look right.", as: ["vibe check"], lesson: 1, tags: ["evals","pitfalls"] },
      { term: "Golden Dataset", def: "A set of inputs with expected answers or rules that a person has checked.", lesson: 2, tags: ["evals","datasets"] },
      { term: "Regression", def: "A test case that passed before a change and fails after it.", lesson: 1, tags: ["testing","quality"] }
    ]
  },
  {
    id: "graders", title: "Graders & Judges",
    terms: [
      { term: "Deterministic Grader", def: "Ordinary code that checks a reply, such as a match, a pattern or a JSON parse. The same input gives the same verdict.", lesson: 3, tags: ["evals","code"] },
      { term: "LLM-as-a-Judge", def: "Using a model to grade another model's output against written instructions.", lesson: 4, tags: ["evals","judges"] },
      { term: "Verbosity Bias", def: "A judge favouring a longer reply even when the extra words add nothing.", lesson: 4, tags: ["evals","biases"] }
    ]
  },
  {
    id: "reference-metrics", title: "Reference & CI Metrics",
    terms: [
      { term: "BERTScore", def: "A metric that matches tokens of a text and a reference by the similarity of their contextual embeddings.", lesson: 5, tags: ["metrics","embeddings"] },
      { term: "ROUGE", def: "Recall-Oriented Understudy for Gisting Evaluation: overlap measures for comparing summaries with references.", lesson: 5, tags: ["metrics","nlp"] },
      { term: "Continuous Evaluation", def: "Running the eval suite automatically on changes, so a failure can block a merge.", lesson: 6, tags: ["ci","devops"] }
    ]
  },
  {
    id: "production-flywheels", title: "Production & Flywheels",
    terms: [
      { term: "A/B test", def: "Showing two versions to different users at random and comparing the results.", lesson: 7, tags: ["mlops","flywheels"] },
      { term: "Implicit Feedback", def: "Clues from what users do, such as asking again, rather than what they rate or write.", lesson: 7, tags: ["telemetry","ux"] },
      { term: "Eval Harness", def: "A program that loads cases, runs the system, grades the replies and reports.", lesson: 8, tags: ["tooling","evals"] }
    ]
  }
];
