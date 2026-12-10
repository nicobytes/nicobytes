# Phi in the Browser — speaker outline

Not published. Same opening as Gemma 4 in the Browser, then Phi only. No task catalog.

Visual system: unofficial Fluent 2 homage. Open Sans, #fafafa canvas, brand #0f6cbd, layered shadows. No Microsoft, Windows or Office logo, no four-square mark, and the deck does not claim affiliation with Microsoft Corporation. Product names (Phi, ONNX Runtime, Foundry Local, Phi Silica) stay because they are the subject.

## Flow

| # | Part | What to say |
|---|------|-------------|
| 1 | Opening | A 3.8B MIT model runs in a tab. No server, no API key. |
| 2 | On-device ML | Latency, offline, privacy. Studio Effects, Live Captions, Phi Silica, Foundry Local. Then the pipeline, then the stack. |
| 3 | Projects | Real Phi apps. **Demo 1:** Phi-3.5 WebGPU space. |
| 4 | Phi-4-mini | MIT. 3.8B, 128K, GQA, 200K vocab, function calling. Benchmarks vs Phi-3.5-mini and Llama 3.2 3B. |
| 5 | ONNX | GenAI export, not a LiteRT conversion. q4f16 shards stay under 2 GB. Chat template comes from the tokenizer. |
| 6 | Angular | Service + signals. **Demo 2.** |
| 7 | Close | Takeaways, resources. |

## Demo 1 — Phi-3.5 WebGPU

https://huggingface.co/spaces/webml-community/phi-3.5-webgpu

Source: https://github.com/huggingface/transformers.js-examples/tree/main/phi-3.5-webgpu

Ask one question. This is Phi-3.5-mini, the previous 3.8B, on the stack the rest of the talk uses for Phi-4-mini.

Other projects named on the slides:

- https://github.com/microsoft/onnxruntime-inference-examples/tree/main/js/chat
- https://github.com/microsoft/PhiCookBook/blob/main/md/02.Application/01.TextAndChat/Phi3/WebGPUWithPhi35Readme.md
- https://github.com/microsoft/Phi3-Chat-WinUI3-Sample
- Foundry Local: `foundry model run phi-4-mini`
- Semantic Kernel console: Phi Cookbook, Text and Chat, Phi-4 ONNX

## Demo 2 — Angular + Phi-4-mini

App: `my-demos/apps/ai-edge-browser`, route `/phi`. `pnpm nx serve ai-edge-browser` on port 4320.

1. Load Phi-4-mini (cache the ~2.9 GB download before the talk).
2. Stream an answer.
3. Turn Wi-Fi off and ask again.
4. Tokens/s is the decode length divided by the generation time.

The model id is `onnx-community/Phi-4-mini-instruct-ONNX-GQA`, dtype `q4f16`, device `webgpu`.

Phi is MIT. There is no Hugging Face token in the page.

## Numbers to re-check

- Benchmarks are from the `microsoft/Phi-4-mini-instruct` model card: MMLU 67.3 / 65.5 / 61.8, MATH 64.0 / 49.8 / 46.7, GSM8K 88.6 / 76.9 / 75.6, BBH 70.4 / 63.1 / 55.4. Columns are Phi-4-mini, Phi-3.5-mini, Llama 3.2 3B.
- q4f16 shard sizes on the GQA repo: `model_q4f16.onnx_data` 1,569,331,200 bytes and `model_q4f16.onnx_data_1` 1,498,152,960 bytes. Together about 2.9 GB.
- `model_q4.onnx_data` is 2,458,386,432 bytes. That is the shard that crosses the ~2 GB ArrayBuffer limit. Do not recommend it for the browser.
- GQA shape from public write-ups of the model card: 24 query heads, 8 KV heads. The card's own sentence is "200K vocabulary, grouped-query attention, and shared input and output embedding."

## Why not LiteRT-LM

LiteRT-LM is the right engine for Gemma. For Phi, the ONNX Runtime GenAI export keeps the grouped-query fusion and a KV cache the WebGPU build understands. A Phi file converted for LiteRT-LM runs, and drops part of that fusion. Transformers.js also applies the Phi chat template from `tokenizer_config.json`, so the talk does not hand-build `<|user|>...<|end|><|assistant|>`.

## Sources

- https://huggingface.co/microsoft/Phi-4-mini-instruct
- https://huggingface.co/onnx-community/Phi-4-mini-instruct-ONNX-GQA
- https://huggingface.co/microsoft/Phi-4-mini-instruct-onnx
- https://huggingface.co/spaces/webml-community/phi-3.5-webgpu
- https://github.com/microsoft/onnxruntime-inference-examples/tree/main/js/chat
- https://github.com/microsoft/PhiCookBook
- https://onnxruntime.ai
- https://learn.microsoft.com/windows/ai/apis/phi-silica
- https://learn.microsoft.com/azure/ai-foundry/foundry-local/overview
