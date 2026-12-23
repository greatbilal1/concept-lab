/* ============================================================
   Machine Learning Explained — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-core-ml-problem", file: "lessons/0001-the-core-ml-problem.html", title: "The Core ML Problem: Learning Functions from Data", topic: "ML Problem", anim: "Generic" },
  { n: 2, id: "features-labels-datasets", file: "lessons/0002-features-labels-datasets.html", title: "Features, Labels, and Datasets (Train, Val, Test)", topic: "Data Splitting", anim: "Generic" },
  { n: 3, id: "loss-functions-measuring-error", file: "lessons/0003-loss-functions-measuring-error.html", title: "Loss Functions: Measuring Error Mathematically", topic: "Loss Functions", anim: "Generic" },
  { n: 4, id: "optimization-gradient-descent", file: "lessons/0004-optimization-gradient-descent.html", title: "Optimization: Gradient Descent Intuition", topic: "Optimization", anim: "Generic" },
  { n: 5, id: "overfitting-underfitting-regularization", file: "lessons/0005-overfitting-underfitting-regularization.html", title: "Overfitting, Underfitting, and Regularization", topic: "Bias-Variance", anim: "Generic" },
  { n: 6, id: "evaluation-metrics-precision-recall-f1", file: "lessons/0006-evaluation-metrics-precision-recall-f1.html", title: "Evaluation Metrics: Accuracy, Precision, Recall, F1", topic: "Metrics", anim: "Generic" },
  { n: 7, id: "end-to-end-ml-pipeline", file: "lessons/0007-end-to-end-ml-pipeline.html", title: "The End-to-End Machine Learning Pipeline", topic: "MLOps Pipeline", anim: "Generic" },
  { n: 8, id: "classical-ml-to-deep-learning", file: "lessons/0008-classical-ml-to-deep-learning.html", title: "From Classical Machine Learning to Deep Learning", topic: "ML vs DL", anim: "Generic" }
];

/* ============================================================
   Machine Learning Explained — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "problem", title: "Problem & Splitting",
    terms: [
      { term: "Model", def: "A mathematical relationship derived from data that a system uses to make predictions, such as rent = w x size.", lesson: 1, tags: ["ml","math"] },
      { term: "Feature Matrix", def: "The table of inputs, called X: one row per example, one column per feature.", lesson: 2, tags: ["ml","data"] },
      { term: "Data Leakage", def: "Building a model with information that would not be available at prediction time, such as averages computed from test rows.", lesson: 2, tags: ["ml","pitfalls"] }
    ]
  },
  {
    id: "optimization", title: "Loss & Optimization",
    terms: [
      { term: "Mean Squared Error", def: "The average of the squared differences between predictions and labels, so large misses weigh heavily.", lesson: 3, tags: ["loss","regression"] },
      { term: "Cross-Entropy Loss", def: "Also called log loss: minus the logarithm of the probability given to what actually happened.", lesson: 3, tags: ["loss","classification"] },
      { term: "Gradient Descent", def: "Repeatedly measuring the slope of the loss and stepping the parameters against it.", lesson: 4, tags: ["optimization","math"] }
    ]
  },
  {
    id: "regularization", title: "Generalization & Regularization",
    terms: [
      { term: "Overfitting", def: "Matching the training set so closely that predictions on new data fail.", lesson: 5, tags: ["ml","generalization"] },
      { term: "L2 Regularization", def: "Adding the sum of squared weights, times a rate, to the loss to keep weights small.", lesson: 5, tags: ["regularization","math"] },
      { term: "Early Stopping", def: "Ending training before the model fully converges, typically when validation loss starts to rise.", lesson: 5, tags: ["training","regularization"] }
    ]
  },
  {
    id: "metrics-ops", title: "Metrics & Production",
    terms: [
      { term: "F1-Score", def: "The harmonic mean of precision and recall; it stays low if either one is low.", lesson: 6, tags: ["metrics","evaluation"] },
      { term: "Training-Serving Skew", def: "A difference between the input data used in training and the input data the model receives when serving.", lesson: 7, tags: ["mlops","production"] },
      { term: "XGBoost", def: "A library that builds ensembles of decision trees whose scores are added together.", lesson: 8, tags: ["algorithms","tabular"] }
    ]
  }
];
