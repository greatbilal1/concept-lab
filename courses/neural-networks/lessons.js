/* ============================================================
   Neural Networks Visually — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-artificial-neuron", file: "lessons/0001-the-artificial-neuron.html", title: "The Artificial Neuron: Weights, Bias, and Activations", topic: "Neuron Anatomy", anim: "Generic" },
  { n: 2, id: "non-linearity-step-to-relu", file: "lessons/0002-non-linearity-step-to-relu.html", title: "Non-Linearity: Why Step Functions Failed and ReLU Succeeded", topic: "Activations", anim: "Generic" },
  { n: 3, id: "mlp-and-forward-propagation", file: "lessons/0003-mlp-and-forward-propagation.html", title: "Multi-Layer Perceptrons and Forward Propagation", topic: "Forward Pass", anim: "Generic" },
  { n: 4, id: "loss-landscape-and-error-gradients", file: "lessons/0004-loss-landscape-and-error-gradients.html", title: "The Loss Landscape and Error Gradients", topic: "Loss Landscapes", anim: "Generic" },
  { n: 5, id: "backpropagation-chain-rule", file: "lessons/0005-backpropagation-chain-rule.html", title: "Backpropagation: The Chain Rule in Action", topic: "Backpropagation", anim: "Generic" },
  { n: 6, id: "learning-rates-batch-sizes", file: "lessons/0006-learning-rates-batch-sizes.html", title: "Learning Rates, Batch Sizes, and Optimization", topic: "Hyperparameters", anim: "Generic" },
  { n: 7, id: "vanishing-exploding-gradients", file: "lessons/0007-vanishing-exploding-gradients.html", title: "Vanishing and Exploding Gradients", topic: "Gradient Stability", anim: "Generic" },
  { n: 8, id: "representation-learning-hidden-layers", file: "lessons/0008-representation-learning-hidden-layers.html", title: "Representation Learning: What Hidden Layers See", topic: "Representation", anim: "Generic" }
];

/* ============================================================
   Neural Networks Visually — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "neuron", title: "Neuron & Activations",
    terms: [
      { term: "Artificial Neuron", def: "Multiplies each input by a weight, adds them and a bias, and passes the total through an activation.", lesson: 1, tags: ["neural-nets","foundations"] },
      { term: "ReLU", def: "Rectified linear unit, max(0, x). Its slope is 1 for positive inputs and 0 for negative ones.", lesson: 2, tags: ["activations","math"] },
      { term: "Universal Approximation Theorem", def: "With enough neurons in one hidden layer and a non-linear activation, a network can approximate any continuous function. It does not say training will find the weights.", lesson: 2, tags: ["theory","math"] }
    ]
  },
  {
    id: "forward-loss", title: "Forward Pass & Loss",
    terms: [
      { term: "Multi-Layer Perceptron", def: "A network of fully connected layers: inputs, one or more hidden layers and an output layer.", lesson: 3, tags: ["architecture","mlp"] },
      { term: "Softmax", def: "Turns raw scores into positive numbers that sum to 1.", lesson: 3, tags: ["math","classification"] },
      { term: "Loss Landscape", def: "The loss seen as a surface over all the parameters. With hidden layers it is generally non-convex.", lesson: 4, tags: ["optimization","theory"] }
    ]
  },
  {
    id: "backprop", title: "Backprop & Training",
    terms: [
      { term: "Backpropagation", def: "Computes the gradient of every parameter by multiplying local slopes from the loss backwards.", lesson: 5, tags: ["algorithms","math"] },
      { term: "AdamW", def: "A version of Adam that applies weight decay separately from the gradient step.", lesson: 6, tags: ["optimizers","training"] },
      { term: "Learning Rate Warmup", def: "Starting with a small learning rate and raising it over the first part of training.", lesson: 6, tags: ["training","schedules"] }
    ]
  },
  {
    id: "stability", title: "Stability & Representations",
    terms: [
      { term: "Vanishing Gradient", def: "A gradient that shrinks as it is multiplied back through many layers, so early layers learn very slowly.", lesson: 7, tags: ["deep-learning","pitfalls"] },
      { term: "Residual Skip Connection", def: "A block that outputs F(x) + x, giving the gradient a direct route back.", lesson: 7, tags: ["architecture","resnets"] },
      { term: "Representation Learning", def: "Training that finds its own useful description of the input in the hidden layers.", lesson: 8, tags: ["deep-learning","representations"] }
    ]
  }
];
