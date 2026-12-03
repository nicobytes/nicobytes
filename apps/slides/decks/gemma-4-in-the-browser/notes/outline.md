# Gemma 4 in the Browser — speaker outline

Not published. 46 slides, roughly 35–40 minutes with both live demos.

## Flow

| # | Part | Slides | Key message |
|---|------|--------|-------------|
| 1 | Opening | 1–3 | A 2B-parameter model now runs in a browser tab: no server, no API key |
| 2 | On-device ML | 4–11 | Latency, offline, privacy. Model + pipeline. AI Edge stack |
| 3 | MediaPipe | 12–18 | Ready-made tasks. **Demo 1.** LLM Inference API is maintenance-only → LiteRT-LM |
| 4 | Gemma 4 | 19–26 | Open family, benchmark vs Gemma 3, E2B/E4B built for edge, Raspberry Pi translator, runs everywhere, community projects |
| 5 | LiteRT-LM | 27–36 | Engine → Conversation → sendMessage / streaming |
| 6 | Angular | 37–43 | Service + signals. Gotchas. **Demo 2** |
| 7 | Close | 44–46 | Takeaways, resources |

## Demo 1 — MediaPipe samples (slide 15)
https://google-ai-edge.github.io/mediapipe-samples-web/#/home

1. Hand Landmarker (camera)
2. Gesture Recognizer
3. Object Detection

Say: nothing is uploaded, the model runs locally.

## Demo 2 — Angular + Gemma 4 (slide 43)
The app lives in a separate repo.

1. Load Gemma 4 (have the model cached beforehand)
2. Stream an answer
3. Turn Wi-Fi off and ask again
4. Optional: show tokens/s (`getBenchmarkInfo()` with `benchmarkEnabled: true`)

Fallback: a screenshot or recording, in case WebGPU or the network misbehaves.

## Things to verify before going on stage
- The Angular snippets (slides 38–41) mirror the demo repo. Align the service/decorator style with the real code.

- Slide 42, "make sure the model is cached": the SDK has a model cache keyed by URL / `sha256` / `cacheKey`; confirm how the demo caches the model.
- Event name and date: `deck.json` uses 2026-12-02.

## Benchmark source (slide 21)
- Gemma 4 model card, Hugging Face (`google/gemma-4-31B-it`), instruction-tuned. Gemma 3 27B without thinking. Gemma 1 and 2 are not in that table.
- Dropped on purpose: the Artificial Analysis Intelligence Index chart. It measures frontier-scale agentic evals, where 1T-parameter models lead and small models score low, so it says nothing about Gemma's niche (small, open, runs in the browser).

## Community slides (24–26)
- 24: Gemma Translator, Raspberry Pi 5 (8 GB) + Gemma 4 E2B via LiteRT-LM. Video from the repo GIF (Apache 2.0).
- 25: "runs everywhere" tiles come from Awesome Gemma (gemma.ai is the official site there). MediaPipe on Pi: `google-ai-edge/mediapipe-samples/examples/*/raspberry_pi` (Python).
- 26: AIventure (Apache 2.0) and Retriever (Apache 2.0) GIFs converted to mp4. WisprGemma has no license in its repo, so no image from it is used.
- Star counts and project status change: re-check before presenting.

## Sources
- LiteRT-LM JS API: https://developers.google.com/edge/litert-lm/js (and the `@litert-lm/core` type declarations, v0.20.0)
- LiteRT-LM overview: https://developers.google.com/edge/litert-lm
- MediaPipe solutions: https://developers.google.com/edge/mediapipe/solutions
- MediaPipe samples: https://github.com/google-ai-edge/mediapipe-samples-web
- Gemma 4 (Google DeepMind): https://deepmind.google/models/gemma
- Earlier talks this deck builds on: *Google AI Edge — Tarija*, *Google MediaPipe + JS*
