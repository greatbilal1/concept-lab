# Resources — Inference, Temperature & Sampling

Opened December 2026.

- [Distilling the Knowledge in a Neural Network](https://arxiv.org/abs/1503.02531), Hinton et al.: softmax with temperature
- [Generation strategies](https://huggingface.co/docs/transformers/generation_strategies), Hugging Face: greedy and sampling
- [logits_process.py](https://github.com/huggingface/transformers/blob/main/src/transformers/generation/logits_process.py), transformers: temperature, top-k, top-p, repetition penalty
- [Hierarchical Neural Story Generation](https://arxiv.org/abs/1805.04833), Fan et al.: top-k
- [The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751), Holtzman et al.: nucleus sampling
- [Advanced usage](https://developers.openai.com/api/docs/guides/advanced-usage), OpenAI: penalties, seed
- [OpenAI OpenAPI description](https://github.com/openai/openai-openapi/tree/manual_spec): parameter ranges
- [Defeating Nondeterminism in LLM Inference](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/), Thinking Machines
- [random](https://docs.python.org/3/library/random.html), Python: seeds
- [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), Anthropic: removed sampling parameters
