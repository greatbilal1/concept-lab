/* ============================================================
   Hallucination & Reliability Engineering — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "mechanics-of-hallucination", file: "lessons/0001-mechanics-of-hallucination.html", title: "The Mechanics of Hallucination: Why Models Confabulate", topic: "Hallucination Mechanics", anim: "Generic" },
  { n: 2, id: "detecting-hallucinations-entailment-consistency", file: "lessons/0002-detecting-hallucinations-entailment-consistency.html", title: "Detecting Hallucinations: Entailment, Self-Check, and Consistency", topic: "Detection", anim: "Generic" },
  { n: 3, id: "grounding-by-construction", file: "lessons/0003-grounding-by-construction.html", title: "Grounding by Construction: Constraining Search Spaces", topic: "Grounding Design", anim: "Generic" },
  { n: 4, id: "fact-checking-loops-verifier-models", file: "lessons/0004-fact-checking-loops-verifier-models.html", title: "Fact-Checking Loops and Verifier Models", topic: "Verifier Models", anim: "Generic" },
  { n: 5, id: "uncertainty-estimation-confidence-scoring", file: "lessons/0005-uncertainty-estimation-confidence-scoring.html", title: "Uncertainty Estimation and Confidence Scoring", topic: "Uncertainty", anim: "Generic" },
  { n: 6, id: "defensive-prompt-design-truthfulness", file: "lessons/0006-defensive-prompt-design-truthfulness.html", title: "Defensive Prompt Design for Truthfulness", topic: "Defensive Prompting", anim: "Generic" },
  { n: 7, id: "human-verification-high-risk-domains", file: "lessons/0007-human-verification-high-risk-domains.html", title: "Human Verification Workflows for High-Risk Domains", topic: "Human Review", anim: "Generic" },
  { n: 8, id: "engineering-mission-critical-reliability", file: "lessons/0008-engineering-mission-critical-reliability.html", title: "Engineering Reliability into Mission-Critical AI", topic: "Reliability Engineering", anim: "Generic" }
];

/* ============================================================
   Hallucination & Reliability Engineering — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "mechanics", title: "Mechanics & Verification",
    terms: [
      { term: "Hallucination", def: "An answer from a language model that sounds plausible and is false or unsupported.", lesson: 1, tags: ["hallucination","safety"] },
      { term: "Confabulation", def: "Filling a gap with something that fits, with no intention to deceive.", lesson: 1, tags: ["theory","psychology"] },
      { term: "Natural Language Inference", def: "Deciding whether a premise entails a claim, contradicts it, or does neither (neutral).", lesson: 2, tags: ["nli","verification"] }
    ]
  },
  {
    id: "methods", title: "Methods & Architecture",
    terms: [
      { term: "Grounding by Construction", def: "Limiting what the model can produce, for example to a source ID, so that code supplies the facts.", lesson: 3, tags: ["architecture","schemas"] },
      { term: "Generator-Verifier", def: "One step drafts an answer and a separate step checks each claim before release.", lesson: 4, tags: ["patterns","verification"] },
      { term: "Semantic Entropy", def: "How spread out sampled answers are after grouping those with the same meaning. Zero means they agree, not that they are right.", lesson: 5, tags: ["metrics","uncertainty"] }
    ]
  },
  {
    id: "prompts", title: "Defensive Prompting",
    terms: [
      { term: "Quotes-First Extraction", def: "Asking for word-for-word quotes from the source before the answer, so code can check them.", as: ["quotes first"], lesson: 6, tags: ["prompting","grounding"] },
      { term: "Uncertainty Permission", def: "Telling the model it may say that it does not know.", as: ["I don't know"], lesson: 6, tags: ["prompting","truthfulness"] },
      { term: "Premise Challenge", def: "Asking the model to correct a wrong assumption in the question before answering.", as: ["premise"], lesson: 6, tags: ["prompting","sycophancy"] }
    ]
  },
  {
    id: "governance", title: "Governance & Defense",
    terms: [
      { term: "Defense in Depth", def: "Several safeguards that fail in different ways, measured together.", lesson: 8, tags: ["security","architecture"] },
      { term: "Automation bias", def: "The habit of accepting what a system says without checking it.", lesson: 7, tags: ["compliance","governance"] },
      { term: "Conformal Prediction", def: "A method that returns a set of answers with a chosen coverage, assuming calibration and new data share a distribution.", lesson: 5, tags: ["statistics","safety"] }
    ]
  }
];
