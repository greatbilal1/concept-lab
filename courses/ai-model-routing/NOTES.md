# Notes — AI Model Routing & Fallbacks

- Running example: the message router for an invoicing app's help desk.
- Model calls in runnable code are plain functions standing in for real models.
- Prices are Anthropic list prices read on 2026-12-23. Quality scores and latencies in Lesson 06 are invented.
- Lesson 02 uses word counts instead of embeddings so it runs with the standard library.
