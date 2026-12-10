---
theme: default
title: Phi in the Browser
info: |
  Running Phi-4-mini on-device in the browser with ONNX Runtime,
  Transformers.js and Angular.
canvasWidth: 1280
colorSchema: light
fonts:
  sans: 'Open Sans'
  mono: 'Cascadia Code'
  provider: none
transition: none
layout: cover
---

<p class="kicker">nicobytes</p>
<h1>Phi in the Browser</h1>
<p class="sub">On-device LLMs with ONNX Runtime and Angular</p>

<!--
Opening. One sentence: "A 3.8-billion-parameter model from Microsoft now runs inside a browser tab — no server, no API key."
Phi-4-mini is MIT, so there is no license gate and no token to paste.
-->

---
layout: content
kicker: About me
color: blue
---

<div class="ms-profile">
  <span class="avatar">
    <img src="/profile.jpg" alt="Nicolas Molina" />
    <i class="dot"></i>
  </span>
  <div>
    <h1>Nicolas Molina</h1>
    <p class="role">Senior Software Engineer · @nicobytes</p>
    <div class="ms-badges">
      <span>Microsoft MVP</span>
      <span>Google Developer Expert · Angular &amp; Web</span>
      <span>Instructor at Platzi</span>
      <span>13+ years building for the web</span>
    </div>
  </div>
</div>

---
layout: content
kicker: Agenda
color: blue
---

<div class="ms-agenda">
  <nav class="ms-drawer" aria-label="What we'll cover">
    <div class="row is-current"><carbon-flash /><span>On-device ML</span><span class="mins">6 min</span></div>
    <div class="row"><carbon-catalog /><span>Projects</span><span class="mins">4 min</span></div>
    <div class="row"><carbon-machine-learning-model /><span>Phi-4-mini</span><span class="mins">7 min</span></div>
    <div class="row"><carbon-flow /><span>ONNX + WebGPU</span><span class="mins">7 min</span></div>
    <div class="row"><carbon-application /><span>Angular demo</span><span class="mins">6 min</span></div>
  </nav>
  <div class="ms-agenda-card">
    <h1>What we'll cover</h1>
    <ul class="ms-facts">
      <li class="is-current"><b>On-device ML</b><span>Why run models next to the user</span></li>
      <li><b>Projects</b><span>Phi apps you can clone today</span></li>
      <li><b>Phi-4-mini</b><span>Microsoft's small open model</span></li>
      <li><b>ONNX + WebGPU</b><span>The graph that actually fits Phi</span></li>
      <li><b>Angular demo</b><span>Streaming a local LLM into signals</span></li>
    </ul>
  </div>
</div>

<!--
Minutes on the drawer are pacing for a 30 minute room, not a published timetable.
-->

---
layout: section
n: '01'
color: blue
---

# On-device ML

<p>Why run models next to the user</p>

---
layout: content
kicker: On-device ML
color: blue
---

<p class="ms-statement">Process data <span class="hl">as close to the user</span> as possible.</p>

<!--
Same idea as the edge stack, now on Microsoft's side of the house. Everything else follows from it.
-->

---
layout: content
kicker: On-device ML
color: blue
---

# The on-device ML case

<div class="ms-cards" style="--cols: 3">
  <div v-click class="ms-card blue">
    <carbon-flash class="ico" />
    <h3>Low latency</h3>
    <p>The answer starts on this machine. No round trip.</p>
  </div>
  <div v-click class="ms-card">
    <carbon-cloud-offline class="ico" />
    <h3>Offline</h3>
    <p>After the weights are cached, the tab still answers.</p>
  </div>
  <div v-click class="ms-card">
    <carbon-locked class="ico" />
    <h3>Privacy</h3>
    <p>The prompt never leaves the browser.</p>
  </div>
</div>

---
layout: content
kicker: On-device ML
color: blue
---

# Microsoft already ships this

<div class="ms-cards" style="--cols: 2">
  <div v-click class="ms-card">
    <div class="head"><carbon-video class="ico" /><h3>Studio Effects</h3></div>
    <p>Background blur, eye contact and auto framing on the NPU.</p>
  </div>
  <div v-click class="ms-card">
    <div class="head"><carbon-closed-caption class="ico" /><h3>Live Captions</h3></div>
    <p>Speech to text on the device. It keeps working offline.</p>
  </div>
  <div v-click class="ms-card">
    <div class="head"><carbon-machine-learning-model class="ico" /><h3>Phi Silica</h3></div>
    <p>The small language model built into Copilot+ PCs. It runs on the NPU.</p>
  </div>
  <div v-click class="ms-card">
    <div class="head"><carbon-terminal class="ico" /><h3>Foundry Local</h3></div>
    <p>The same Phi family, on your machine, for apps you ship.</p>
  </div>
</div>

<p class="ms-source">Windows AI APIs · Phi Silica · Azure AI Foundry Local</p>

<!--
Studio Effects and Live Captions are the product proof. Phi Silica is Phi-class on the NPU, not in the browser. Foundry Local is the developer path on Windows. The browser path is the rest of this talk.
-->

---
layout: content
kicker: On-device ML
color: blue
---

# Two parts: the model and the pipeline

<Flow
  style="margin-top: 48px"
  :steps="[
    { label: 'Input', sub: 'text · mic · camera' },
    { label: 'Pre-processing', tone: 'teal' },
    { label: 'Model inference', tone: 'blue' },
    { label: 'Post-processing', tone: 'teal' },
    { label: 'Output' },
  ]"
  :active="[1, 2, 3]"
  :groups="[
    { from: 1, to: 1, label: 'Pipeline', tone: 'teal' },
    { from: 2, to: 2, label: 'Model', tone: 'blue' },
    { from: 3, to: 3, label: 'Pipeline', tone: 'teal' },
  ]"
/>

---
layout: content
kicker: On-device ML
color: blue
---

# Both involve a lot of complexity

<p class="lede">All of it gets in the way of shipping.</p>

<div class="ms-chips">
  <span>Tokenization</span>
  <span>Chat templates</span>
  <span>Stop tokens</span>
  <span>KV cache</span>
  <span>Operator fusion</span>
  <span>Quantization</span>
  <span>Sharding</span>
  <span>WebGPU</span>
  <span>WebNN</span>
  <span>WASM threads</span>
  <span>GPU transfer</span>
  <span>Browser cache</span>
</div>

---
layout: content
kicker: On-device ML
color: blue
---

# The web stack for Phi

<StackDiagram />

<!--
Click through: your app, Transformers.js text-generation, ONNX Runtime Web, then WebGPU, WebNN, CPU and NPU.
-->

---
layout: section
n: '02'
color: teal
---

# Projects

<p>Phi apps you can clone today</p>

---
layout: content
kicker: Projects
color: teal
---

# Phi already runs in a tab

<div class="ms-cards" style="--cols: 3">
  <div class="ms-card teal">
    <h3>Phi-3.5 WebGPU</h3>
    <p>Hugging Face. React chat on Transformers.js. Phi-3.5-mini, in the browser. We open this one.</p>
  </div>
  <div class="ms-card">
    <h3>ONNX Runtime chat</h3>
    <p>Microsoft's sample. Phi-3-mini on onnxruntime-web, called directly. The files stay under 2 GB.</p>
  </div>
  <div class="ms-card">
    <h3>WebGPU RAG</h3>
    <p>Phi Cookbook. Phi-3.5 answers from a file on the machine. Same tab, a retrieval step in front.</p>
  </div>
</div>

<p class="ms-source">webml-community/phi-3.5-webgpu · onnxruntime-inference-examples/js/chat · microsoft/PhiCookBook</p>

<!--
These are real repos, not a task catalog. Phi-3.5 WebGPU is the live demo: huggingface.co/spaces/webml-community/phi-3.5-webgpu. Source: github.com/huggingface/transformers.js-examples/tree/main/phi-3.5-webgpu.
ONNX Runtime chat: github.com/microsoft/onnxruntime-inference-examples/tree/main/js/chat. It uses the WebGPU build of Phi-3-mini and keeps each file under 2 GB so the browser can cache it. That limit comes back in the ONNX section.
RAG: github.com/microsoft/PhiCookBook/blob/main/md/02.Application/01.TextAndChat/Phi3/WebGPUWithPhi35Readme.md
-->

---
layout: content
kicker: Projects
color: teal
---

# And on the machine, not only in the tab

<div class="ms-cards" style="--cols: 3">
  <div class="ms-card teal">
    <h3>Foundry Local</h3>
    <p>Run phi-4-mini on your machine. It exposes an OpenAI-compatible server.</p>
  </div>
  <div class="ms-card">
    <h3>WinUI 3 chat</h3>
    <p>Microsoft's sample. Phi-3-mini ONNX inside a Windows app.</p>
  </div>
  <div class="ms-card">
    <h3>Semantic Kernel</h3>
    <p>A .NET console that chats with Phi-4 ONNX. Same weights, a different host.</p>
  </div>
</div>

<p class="ms-source">microsoft/PhiCookBook · microsoft/Phi3-Chat-WinUI3-Sample</p>

<!--
Foundry Local is the command from Microsoft's own walkthrough. WinUI sample: github.com/microsoft/Phi3-Chat-WinUI3-Sample. The Semantic Kernel console is the Phi-4 ONNX sample in the cookbook, under Text and Chat. Do not demo these. Name them and move on. The live one is the browser space.
-->

---
layout: content
kicker: Projects
color: teal
---

# Phi-3.5, in the tab

<div class="ms-media">
  <img class="ms-shot" src="/projects/phi-35-webgpu.png" alt="Phi-3.5 WebGPU load screen, with the 2.3 GB cache note and a Load model button" />
  <ul class="ms-side">
    <li><b>Phi-3.5-mini</b><span>3.82B. The previous small Phi.</span></li>
    <li><b>Transformers.js</b><span>ONNX Runtime Web, on WebGPU.</span></li>
    <li><b>About 2.3 GB</b><span>Cached after the first load.</span></li>
    <li><b>One question</b><span>The prompt stays in the tab.</span></li>
  </ul>
</div>

<p class="ms-source">webml-community/phi-3.5-webgpu</p>

<!--
Open https://huggingface.co/spaces/webml-community/phi-3.5-webgpu. It is Phi-3.5-mini, the previous 3.8B, on the same stack we use next for Phi-4-mini. One question is enough. If the weights are still downloading, talk over the progress bar: this is the same wait our Angular demo has.
The still on this slide is that load screen. The mascot is cropped out: it draws the Microsoft four-square mark, and this deck does not use that mark.
-->

---
layout: section
n: '03'
color: purple
---

# Phi-4-mini

<p>Microsoft's small open model</p>

---
layout: content
kicker: Phi-4-mini
color: purple
---

<p class="ms-statement">A small model, trained on <span class="hl">reasoning-dense</span> data.</p>
<p class="ms-source">Microsoft · Phi-4-mini-instruct · February 2025</p>

<div class="ms-chips big" style="margin-top: 28px">
  <span>Open weights</span>
  <span>MIT</span>
  <span>Commercial use</span>
</div>

<!--
MIT is the practical difference on stage: no gated repo, no Hugging Face token in the page.
-->

---
layout: content
kicker: Phi-4-mini
color: purple
---

# The family, and the one that fits a tab

<div class="ms-cards" style="--cols: 2">
  <div class="ms-card">
    <h3>Phi-4 · 14B</h3>
    <p>The full model. Strong math and reasoning. Too heavy for a browser tab.</p>
  </div>
  <div class="ms-card purple">
    <h3>Phi-4-mini · 3.8B</h3>
    <p>The browser model. Same family, built for constrained memory.</p>
  </div>
  <div class="ms-card">
    <h3>Phi-4-multimodal · 5.6B</h3>
    <p>Text, images and speech in one checkpoint.</p>
  </div>
  <div class="ms-card">
    <h3>Phi-4-reasoning · 14B</h3>
    <p>Longer thinking traces. A laptop model, not a tab model.</p>
  </div>
</div>

---
layout: content
kicker: Phi-4-mini
color: purple
---

# Ahead of the previous 3.8B

<p class="lede">Phi-4-mini against Phi-3.5-mini and Llama 3.2 3B.</p>

<BarChart
  :cols="2"
  :max="100"
  :groups="[
    { title: 'MMLU', target: 65.5, rows: [
      { label: 'Phi-4-mini', value: 67.3, text: '67.3', tone: 'purple' },
      { label: 'Phi-3.5-mini', value: 65.5, text: '65.5', tone: 'blue' },
      { label: 'Llama 3.2 3B', value: 61.8, text: '61.8', tone: 'grey' },
    ] },
    { title: 'MATH', target: 49.8, callout: '64.0', rows: [
      { label: 'Phi-4-mini', value: 64.0, text: '64.0', tone: 'purple' },
      { label: 'Phi-3.5-mini', value: 49.8, text: '49.8', tone: 'blue' },
      { label: 'Llama 3.2 3B', value: 46.7, text: '46.7', tone: 'grey' },
    ] },
    { title: 'GSM8K', target: 76.9, rows: [
      { label: 'Phi-4-mini', value: 88.6, text: '88.6', tone: 'purple' },
      { label: 'Phi-3.5-mini', value: 76.9, text: '76.9', tone: 'blue' },
      { label: 'Llama 3.2 3B', value: 75.6, text: '75.6', tone: 'grey' },
    ] },
    { title: 'BigBench Hard', target: 63.1, rows: [
      { label: 'Phi-4-mini', value: 70.4, text: '70.4', tone: 'purple' },
      { label: 'Phi-3.5-mini', value: 63.1, text: '63.1', tone: 'blue' },
      { label: 'Llama 3.2 3B', value: 55.4, text: '55.4', tone: 'grey' },
    ] },
  ]"
/>

<p class="ms-source">Source: microsoft/Phi-4-mini-instruct model card. MMLU is 5-shot. MATH is 0-shot CoT. GSM8K is 8-shot CoT.</p>

---
layout: content
kicker: Phi-4-mini
color: purple
---

# What changed inside the 3.8B

<div class="ms-cards" style="--cols: 3">
  <div class="ms-card purple">
    <h3>Grouped-query attention</h3>
    <p>24 query heads, 8 key/value heads. Less cache, same width.</p>
  </div>
  <div class="ms-card">
    <h3>200K vocabulary</h3>
    <p>Shared input and output embeddings. Better multilingual tokenization.</p>
  </div>
  <div class="ms-card">
    <h3>Function calling</h3>
    <p>Tools go in the chat template. The model was post-trained for them.</p>
  </div>
  <div class="ms-card">
    <h3>128K context</h3>
    <p>Long prompts, on a small model. The browser demo stays much shorter.</p>
  </div>
  <div class="ms-card">
    <h3>23 languages</h3>
    <p>Trained for multilingual prompts, English-strong.</p>
  </div>
  <div class="ms-card purple">
    <h3>MIT</h3>
    <p>No license click-through. No token in the page.</p>
  </div>
</div>

<p class="ms-source">Model card: "200K vocabulary, grouped-query attention, and shared input and output embedding."</p>

---
layout: content
kicker: Phi-4-mini
color: purple
---

# Small enough for the browser

<div class="ms-stats" style="--cols: 3">
  <div class="ms-stat">
    <div class="top"><carbon-machine-learning-model /><span>Parameters</span><carbon-overflow-menu-horizontal class="more" /></div>
    <b>3.8B</b>
    <span class="pill">Dense decoder</span>
  </div>
  <div class="ms-stat">
    <div class="top"><carbon-chip /><span>Weights</span><carbon-overflow-menu-horizontal class="more" /></div>
    <b>2.9 GB</b>
    <span class="pill ok">Two shards</span>
    <span class="meter" aria-hidden="true"><i class="a"></i><i class="b"></i></span>
    <span class="cap">1.46 GB and 1.40 GB, q4f16</span>
  </div>
  <div class="ms-stat">
    <div class="top"><carbon-text-font /><span>Context</span><carbon-overflow-menu-horizontal class="more" /></div>
    <b>128K</b>
    <span class="pill">Tokens</span>
  </div>
</div>

<p class="lede" style="margin-top: 28px">Each shard stays under 1.5 GB. That is the build we load.</p>

<!--
q4f16 files on onnx-community/Phi-4-mini-instruct-ONNX-GQA: model_q4f16.onnx_data is 1.46 GB and model_q4f16.onnx_data_1 is 1.40 GB, plus a small graph. About 2.9 GB together.
The q4 pack includes a 2.46 GB shard. That one is the problem child. Next section.
-->

---
layout: content
kicker: Phi-4-mini
color: purple
---

# Phi runs outside the tab too

<div class="ms-cards compact" style="--cols: 3">
  <div class="ms-card purple">
    <div class="head"><carbon-application-web class="ico" /><h3>Browser</h3></div>
    <p>Transformers.js on ONNX Runtime Web, WebGPU, q4f16.</p>
  </div>
  <div class="ms-card">
    <div class="head"><carbon-screen class="ico" /><h3>Windows</h3></div>
    <p>Phi Silica on Copilot+ NPUs. ONNX Runtime GenAI. Foundry Local.</p>
  </div>
  <div class="ms-card">
    <div class="head"><carbon-chip class="ico" /><h3>CPU and mobile</h3></div>
    <p>Microsoft's int4 ONNX build, including mobile CPUs.</p>
  </div>
  <div class="ms-card">
    <div class="head"><carbon-laptop class="ico" /><h3>Laptops</h3></div>
    <p>Ollama and LM Studio, from the same weights.</p>
  </div>
  <div class="ms-card">
    <div class="head"><carbon-cloud class="ico" /><h3>Azure</h3></div>
    <p>Azure AI Foundry, when the model should not live on the device.</p>
  </div>
  <div class="ms-card purple">
    <div class="head"><carbon-code class="ico" /><h3>Your app</h3></div>
    <p>One Angular service. The rest of this talk.</p>
  </div>
</div>

<p class="ms-source">microsoft/Phi-4-mini-instruct-onnx · Windows AI · Foundry Local</p>

---
layout: section
n: '04'
color: navy
---

# ONNX for Phi

<p>The graph has to match the model</p>

---
layout: content
kicker: ONNX Runtime
color: navy
---

# What we are actually running

<div class="ms-cards" style="--cols: 3">
  <div class="ms-card navy">
    <h3>ONNX Runtime</h3>
    <p>Microsoft's inference engine. The same runtime on servers, Windows, mobile and the browser.</p>
  </div>
  <div class="ms-card">
    <h3>GenAI export</h3>
    <p>ORT GenAI builds the Phi graph: fused attention, the KV cache, int4 weights.</p>
  </div>
  <div class="ms-card">
    <h3>Runtime Web</h3>
    <p>WASM, WebGPU and WebNN. Transformers.js sits on that runtime.</p>
  </div>
</div>

<p class="ms-source">onnxruntime.ai · microsoft/Phi-4-mini-instruct-onnx</p>

---
layout: content
kicker: ONNX Runtime
color: navy
---

# Why this, and not a LiteRT conversion

<div class="ms-cards" style="--cols: 3">
  <div v-click class="ms-card navy">
    <h3>The attention matches</h3>
    <p>Phi-4-mini is grouped-query attention. The GQA ONNX graph is fused for that, with a KV cache WebGPU can run.</p>
  </div>
  <div v-click class="ms-card">
    <h3>The files stay under 2 GB</h3>
    <p>Chromium can fail a tensor past 2 GB. q4f16 ships as 1.46 GB and 1.40 GB. The q4 pack has a 2.46 GB shard.</p>
  </div>
  <div v-click class="ms-card">
    <h3>The template is the tokenizer's</h3>
    <p>Pass messages. The library applies <code>&lt;|user|&gt;…&lt;|end|&gt;&lt;|assistant|&gt;</code> and the stop tokens.</p>
  </div>
</div>

<p class="ms-note">LiteRT-LM can load a converted Phi. Its kernels are tuned for Gemma, so that conversion drops the GQA fusion.</p>

<!--
Say this plainly if the room saw the Gemma talk. LiteRT-LM is the right engine for Gemma. It is the wrong engine for Phi.
Numbers: onnx/model_q4f16.onnx_data is 1,569,331,200 bytes. onnx/model_q4f16.onnx_data_1 is 1,498,152,960 bytes. model_q4.onnx_data is 2,458,386,432 bytes.
Chat template tokens are the Phi ones: <|system|>, <|user|>, <|end|>, <|assistant|>. Do not build that string yourself.
-->

---
layout: content
kicker: ONNX Runtime
color: navy
---

# The browser build

<div class="ms-swap">
  <div class="box old">
    <small>Skip in the browser</small>
    <b>model_q4</b>
    <span class="pill bad">2.46 GB</span>
    <span>A 2.46 GB shard. Past the ArrayBuffer limit.</span>
  </div>
  <div class="arrow">→</div>
  <div class="box new">
    <small>Load this</small>
    <b>q4f16 · GQA</b>
    <span class="pill ok">Under 2 GB</span>
    <span>Two shards, 1.46 GB and 1.40 GB. Weights in 4-bit, compute in fp16.</span>
  </div>
</div>

<p class="ms-note">Repo: onnx-community/Phi-4-mini-instruct-ONNX-GQA. dtype: q4f16. device: webgpu.</p>

---
layout: code
kicker: ONNX Runtime
color: navy
ctx: ts
---

```ts {1|3-6|8-10|all}
import { pipeline, env } from '@huggingface/transformers';

env.useBrowserCache = true;
env.allowLocalModels = false;

const MODEL_ID = 'onnx-community/Phi-4-mini-instruct-ONNX-GQA';

const generator = await pipeline('text-generation', MODEL_ID, {
  device: 'webgpu',
  dtype: 'q4f16',
});
```

<!--
useBrowserCache writes the shards to the Cache API. The second visit, and the Wi-Fi-off demo, depend on it.
allowLocalModels stays false: we always resolve the Hugging Face repo, then the browser cache.
The first call downloads about 2.9 GB. Have it cached before you go on stage.
-->

---
layout: code
kicker: ONNX Runtime
color: navy
ctx: ts
---

```ts {1-6|8-14|all}
const messages = [
  { role: 'system', content: 'You are a concise coding assistant.' },
  { role: 'user', content: 'What is the capital of France?' },
];

const output = await generator(messages, {
  max_new_tokens: 512,
  temperature: 0.7,
  do_sample: true,
});
```

<p>The tokenizer reads <code>tokenizer_config.json</code> and applies the Phi chat template.</p>

<!--
You do not concatenate <|user|> yourself, and you do not guess the stop token. apply_chat_template does both.
The demo passes the whole thread, not a single turn, so the model sees the conversation.
-->

---
layout: code
kicker: ONNX Runtime
color: navy
ctx: ts
---

```ts {1-6|8-13|all}
const streamer = new TextStreamer(generator.tokenizer, {
  skip_prompt: true,
  skip_special_tokens: true,
  callback_function: (token) => onToken(token),
});

await generator(messages, {
  max_new_tokens: 512,
  temperature: 0.7,
  do_sample: true,
  streamer,
});
```

<p><code>skip_prompt</code> hides the echoed chat template. Only the new text is streamed.</p>

---
layout: section
n: '05'
color: blue
---

# Angular + Phi

<p>Streaming a local LLM into signals</p>

---
layout: content
kicker: Angular demo
color: blue
---

# The architecture

<Flow
  :steps="[
    { label: 'Chat component', sub: 'template', tone: 'purple' },
    { label: 'LlmService', sub: 'signals', tone: 'purple' },
    { label: 'pipeline()', sub: '@huggingface/transformers', tone: 'teal' },
    { label: 'Phi-4-mini', sub: 'ONNX q4f16 · WebGPU', tone: 'navy' },
  ]"
  :groups="[
    { from: 0, to: 1, label: 'Angular', tone: 'purple' },
    { from: 2, to: 3, label: 'On the user\'s device', tone: 'teal' },
  ]"
/>

<p class="lede" style="margin-top: 36px">No backend. No API key. The prompt never leaves the browser.</p>

---
layout: code
kicker: Angular demo
color: blue
ctx: angular
---

```ts {1-2|4-5|7-12|all}
@Injectable({ providedIn: 'root' })
export class LlmService {
  readonly status = signal<'idle' | 'loading' | 'ready'>('idle');
  private generator?: TextGenerator;

  async load() {
    this.status.set('loading');
    this.generator = await pipeline('text-generation', PHI_4_MINI, {
      device: 'webgpu',
      dtype: 'q4f16',
    });
    this.status.set('ready');
  }
}
```

---
layout: code
kicker: Angular demo
color: blue
ctx: angular
---

```ts {1|3-8|10-16|all}
readonly answer = signal('');

async ask(prompt: string) {
  this.answer.set('');
  const streamer = new TextStreamer(this.generator.tokenizer, {
    skip_prompt: true,
    skip_special_tokens: true,
    callback_function: (token) => {
      this.answer.update((text) => text + token);
    },
  });

  await this.generator(messages, {
    max_new_tokens: 512,
    temperature: 0.7,
    do_sample: true,
    streamer,
  });
}
```

<!--
messages is the system prompt plus the thread plus this turn. The service keeps that array. The slide omits the bookkeeping.
-->

---
layout: code
kicker: Angular demo
color: blue
ctx: angular
---

```ts
@Component({
  template: `
    <textarea #box></textarea>
    <button (click)="llm.ask(box.value)">Ask</button>

    @if (llm.status() === 'loading') { <p>Downloading…</p> }
    <p>{{ llm.answer() }}</p>
  `,
})
export class Chat {
  llm = inject(LlmService);
}
```

---
layout: content
kicker: Angular demo
color: blue
---

# Before you ship it

<div class="ms-cards" style="--cols: 2">
  <div class="ms-card blue">
    <h3>WebGPU is required</h3>
    <p>Check <code>navigator.gpu</code>. Current Edge or Chrome, on a machine with a GPU.</p>
  </div>
  <div class="ms-card">
    <h3>The first load is 2.9 GB</h3>
    <p>Show progress. <code>env.useBrowserCache</code> is what makes the second visit instant.</p>
  </div>
  <div class="ms-card">
    <h3>Stay under 2 GB per file</h3>
    <p>Use the q4f16 GQA shards.</p>
  </div>
  <div class="ms-card">
    <h3>One pipeline</h3>
    <p>Load it once. A second 3B model will not fit next to it.</p>
  </div>
</div>

<div class="ms-warning">
  <carbon-warning />
  <span>A single 2.46 GB tensor can fail in Chromium.</span>
</div>

<!--
The demo also sends COOP same-origin and COEP require-corp so ONNX Runtime can use threads. Mention it if someone asks why a static host needs headers.
Phi is MIT. There is no Hugging Face token. Do not add one "just in case".
-->

---
layout: content
kicker: Angular demo
color: blue
---

# Angular + Phi-4-mini

<div class="ms-media">
  <img class="ms-shot" src="/projects/phi-4-mini.png" alt="Angular Phi-4-mini load screen, with the model id and a Load Phi-4-mini button" />
  <ul class="ms-side">
    <li><b>Load the model</b><span>q4f16 GQA shards, about 2.9 GB.</span></li>
    <li><b>Stream the answer</b><span>Token by token, into a signal.</span></li>
    <li><b>Turn Wi-Fi off</b><span>Ask again from the cache.</span></li>
    <li><b>Read the rate</b><span>Generated tokens over elapsed seconds.</span></li>
  </ul>
</div>

<p class="ms-source">my-demos · ai-edge-browser · localhost:4320/phi</p>

<!--
Live demo from my-demos, app ai-edge-browser, route /phi, port 4320. Cache the model before the talk. If WebGPU or the download fails, stay on this slide and walk the code.
The still is the load screen of this page. Do not click Load during a screenshot pass. The first download is about 2.9 GB.
-->

---
layout: content
kicker: Takeaways
color: blue
---

# Takeaways

<ul class="ms-list">
  <li>On-device means low latency, offline use and a prompt that stays in the tab</li>
  <li>The samples already exist: a browser chat, a WinUI app, Foundry Local</li>
  <li>Phi-4-mini is the 3.8B MIT model. Load the q4f16 GQA shards</li>
  <li>Angular signals turn the token callback into the text on screen</li>
</ul>

---
layout: content
kicker: Resources
color: blue
---

# Resources

<div class="ms-links">
  <div class="head"><b>Name</b><span>Where</span></div>
  <div><b>Phi-4-mini</b><span>huggingface.co/microsoft/Phi-4-mini-instruct</span></div>
  <div class="is-selected"><b>Browser weights</b><span>huggingface.co/onnx-community/Phi-4-mini-instruct-ONNX-GQA</span></div>
  <div><b>Official ONNX</b><span>huggingface.co/microsoft/Phi-4-mini-instruct-onnx</span></div>
  <div><b>Phi-3.5 WebGPU</b><span>huggingface.co/spaces/webml-community/phi-3.5-webgpu</span></div>
  <div><b>Phi Cookbook</b><span>github.com/microsoft/PhiCookBook</span></div>
  <div><b>Phi Silica</b><span>learn.microsoft.com/windows/ai/apis/phi-silica</span></div>
</div>

---
layout: thanks
---

<p class="kicker">Thank you</p>
<h1>Questions?</h1>
<div class="links">
  <div><b>Speaker</b>Nicolas Molina · Microsoft MVP</div>
  <div><b>Web</b>nicobytes.com</div>
  <div><b>Social</b>@nicobytes</div>
</div>
<div class="ms-actions">
  <a class="btn secondary" href="https://x.com/nicobytes">@nicobytes</a>
  <a class="btn primary" href="https://nicobytes.com">nicobytes.com</a>
</div>
