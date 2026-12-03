---
theme: default
title: Gemma 4 in the Browser
info: |
  Running Gemma 4 on-device in the browser with Google AI Edge:
  MediaPipe, LiteRT-LM and Angular.
canvasWidth: 1280
colorSchema: light
fonts:
  sans: 'Google Sans Flex'
  mono: 'Google Sans Code'
  # Loaded in index.html
  provider: none
transition: fade
layout: cover
---

<p class="kicker">Google AI Edge</p>
<h1><em>Gemma 4</em><br/>in the Browser</h1>
<p class="sub">On-device LLMs with LiteRT-LM and Angular</p>
<p class="byline">Nicolas Molina · @nicobytes</p>

<!--
Opening. One sentence: "Today a 2-billion-parameter model runs inside a browser tab — no server, no API key."
-->

---
layout: content
kicker: About me
color: blue
---

<div class="g-profile">
  <img src="/profile.jpg" alt="Nicolas Molina" />
  <div>
    <h1>Nicolas Molina</h1>
    <p class="role">Senior Software Engineer · @nicobytes</p>
    <div class="g-badges">
      <div><i style="background: var(--blue)"></i>Google Developer Expert · Angular &amp; Web</div>
      <div><i style="background: var(--red)"></i>Microsoft MVP</div>
      <div><i style="background: var(--yellow)"></i>Instructor at Platzi</div>
      <div><i style="background: var(--green)"></i>13+ years building for the web</div>
    </div>
  </div>
</div>

---
layout: content
kicker: Agenda
color: blue
---

# What we'll cover

<ul class="g-list">
  <li><b>On-device ML</b><small>Why run models next to the user</small></li>
  <li><b>MediaPipe on the web</b><small>Ready-made vision, audio and text tasks</small></li>
  <li><b>Gemma 4</b><small>Google's open model family</small></li>
  <li><b>LiteRT-LM</b><small>The JavaScript API that runs Gemma in a tab</small></li>
  <li><b>Angular demo</b><small>Streaming a local LLM into signals</small></li>
</ul>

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

<p class="g-statement">Process data <span class="hl">as close to the user</span> as possible.</p>

<!--
This is the core idea of Google AI Edge. Everything else in the talk follows from it.
-->

---
layout: content
kicker: On-device ML
color: blue
---

# The on-device ML explosion

<div class="g-cards" style="--cols: 3">
  <div v-click class="g-card blue">
    <carbon-flash class="ico" />
    <h3>Low latency</h3>
    <p>Lower latency and close-knit interactions with the user.</p>
  </div>
  <div v-click class="g-card yellow">
    <carbon-cloud-offline class="ico" />
    <h3>Offline</h3>
    <p>Models keep working without a connection.</p>
  </div>
  <div v-click class="g-card green">
    <carbon-locked class="ico" />
    <h3>Privacy preserving</h3>
    <p>Sensitive data never leaves the device.</p>
  </div>
</div>

---
layout: content
kicker: On-device ML
color: blue
---

# A new generation of products

<div class="g-cards" style="--cols: 4">
  <div v-click class="g-card">
    <logos-google-meet class="ico" />
    <h3>Google Meet</h3>
    <p>Background blur and replace</p>
  </div>
  <div v-click class="g-card">
    <logos-google-home class="ico" />
    <h3>Nest</h3>
    <p>Package and person detection, hand gestures</p>
  </div>
  <div v-click class="g-card">
    <logos-google-photos class="ico" />
    <h3>Google Photos</h3>
    <p>Photo Unblur</p>
  </div>
  <div v-click class="g-card">
    <logos-youtube-icon class="ico" />
    <h3>YouTube</h3>
    <p>AR try-on</p>
  </div>
</div>

---
layout: content
kicker: On-device ML
color: blue
---

# Background blur in Google Meet

<video class="g-video" src="/meet/meet-background-blur.mp4" autoplay loop muted playsinline></video>

<p class="g-source">MediaPipe · WebAssembly · WebGL. Source: Google Research, "Background Features in Google Meet, Powered by Web ML", Oct 30, 2020.</p>

---
layout: content
kicker: On-device ML
color: blue
---

# Two parts: the model and the pipeline

<Flow
  style="margin-top: 72px"
  :steps="[
    { label: 'Input', sub: 'camera · mic' },
    { label: 'Pre-processing', tone: 'green' },
    { label: 'Model inference', tone: 'blue' },
    { label: 'Post-processing', tone: 'green' },
    { label: 'Output' },
  ]"
  :active="[1, 2, 3]"
  :groups="[
    { from: 1, to: 1, label: 'Pipeline', tone: 'green' },
    { from: 2, to: 2, label: 'Model', tone: 'blue' },
    { from: 3, to: 3, label: 'Pipeline', tone: 'green' },
  ]"
/>

---
layout: content
kicker: On-device ML
color: blue
---

# Both involve a lot of complexity

<p class="lede">All of it hinders fast development.</p>

<div class="g-chips">
  <span>Buffer management</span>
  <span>Data subsampling</span>
  <span>Flow control</span>
  <span>Timestamp alignment</span>
  <span>Thread management</span>
  <span>GPU/CPU data transfer</span>
  <span>Format conversion</span>
  <span>Image filtering</span>
  <span>OpenGL ES</span>
  <span>Metal</span>
  <span>Java Native Interface</span>
  <span>Multi-threaded GPU compute</span>
  <span>Performance profiling</span>
  <span>Resource caching</span>
</div>

---
layout: content
kicker: On-device ML
color: blue
---

# Google AI Edge

<StackDiagram />

<!--
Click through the layers: your app on top; MediaPipe Tasks for ready-made vision/audio/text; LiteRT-LM for LLMs; LiteRT as the runtime; WebGPU/CPU/GPU/NPU at the bottom.
-->

---
layout: section
n: '02'
color: green
---

# MediaPipe on the web

<p>Ready-to-use on-device ML tasks</p>

---
layout: content
kicker: MediaPipe
color: green
---

# MediaPipe Tasks hide the pipeline

<Flow
  :steps="[
    { label: 'Input', sub: 'live camera' },
    { label: 'Pre-processing' },
    { label: 'Model inference' },
    { label: 'Post-processing' },
    { label: 'Output' },
  ]"
  :groups="[{ from: 1, to: 3, label: 'MediaPipe Tasks', tone: 'green' }]"
/>

<p class="lede" style="margin-top: 40px"><b class="tx-green">Model Maker</b> adds the other half: customize the model with your own data.</p>

---
layout: content
kicker: MediaPipe
color: green
---

# 22 tasks, five categories

<div class="g-rows">
  <div><b class="blue">Vision<small>11</small></b><span>Hand Landmarker · Gesture Recognizer · Object Detector …</span></div>
  <div><b class="green">Text<small>5</small></b><span>Text Classifier · Text Embedder · Language Detector …</span></div>
  <div><b class="yellow">Audio<small>3</small></b><span>Audio Classifier · Audio Transcriber · Text-to-Speech</span></div>
  <div><b class="red">Retrieval<small>2</small></b><span>Semantic Retriever · Universal Embedder</span></div>
  <div><b>Decision<small>1</small></b><span>Decision Maker</span></div>
</div>

<p class="g-note">Platforms: Web, Android, iOS, Python and Flutter. Not every task ships on every platform.</p>

---
layout: demo
color: green
url: google-ai-edge.github.io/mediapipe-samples-web
---

<div class="g-demo-body">
  <h1>MediaPipe samples</h1>
  <ul class="g-list">
    <li>Hand Landmarker</li>
    <li>Gesture Recognizer</li>
    <li>Object Detection</li>
    <li>Image Segmentation</li>
  </ul>
</div>

<!--
Switch to the browser. Suggested order: Hand Landmarker (camera), Gesture Recognizer, Object Detection. Point out: no upload, everything runs locally.
-->

---
layout: code
kicker: MediaPipe
color: green
ctx: terminal
---

```bash
npm i @mediapipe/tasks-vision
```

```ts
import {
  FilesetResolver,
  GestureRecognizer,
} from '@mediapipe/tasks-vision';

// or straight from a CDN:
// 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/+esm'
```

---
layout: code
kicker: MediaPipe
color: green
ctx: ts
---

```ts {1|3-8|10|all}
const vision = await FilesetResolver.forVisionTasks(WASM_URL);

const recognizer = await GestureRecognizer.createFromOptions(
  vision,
  {
    baseOptions: { modelAssetPath: MODEL_URL, delegate: 'GPU' },
    runningMode: 'VIDEO',
  },
);

const result = recognizer.recognizeForVideo(video, now);
```

<!--
Same shape for every vision task: resolve the WASM files, create the task with a model, call it per frame.
-->

---
layout: content
kicker: MediaPipe
color: green
---

# LLMs have a new home

<div class="g-swap">
  <div class="box old">
    <small>Maintenance only</small>
    <b>@mediapipe/tasks-genai</b>
    <span>LlmInference</span>
  </div>
  <div class="arrow">→</div>
  <div class="box new">
    <small>Recommended for web</small>
    <b>@litert-lm/core</b>
    <span>Engine · Conversation</span>
  </div>
</div>

<p class="g-note">The MediaPipe docs recommend migrating web projects to the LiteRT-LM JavaScript API.</p>

---
layout: section
n: '03'
color: red
---

# Gemma 4

<p>Google's open model family</p>

---
layout: content
kicker: Gemma 4
color: red
---

<p class="g-statement">Byte for byte, the most capable <span class="hl-red">open</span> models.</p>
<p class="g-source">Google DeepMind · April 2026</p>

<div class="g-chips big" style="margin-top: 36px">
  <span>Open weights</span>
  <span>Apache 2.0</span>
  <span>Commercial use</span>
</div>

---
layout: content
kicker: Gemma 4
color: red
---

# Gemma 4 vs Gemma 3

<p class="lede">E4B, the browser-sized model, already beats Gemma 3 27B.</p>

<BarChart
  :cols="2"
  :max="100"
  :groups="[
    { title: 'MMLU Pro', rows: [
      { label: 'Gemma 4 31B', value: 85.2, text: '85.2%', tone: 'blue' },
      { label: 'Gemma 4 E4B', value: 69.4, text: '69.4%', tone: 'red' },
      { label: 'Gemma 3 27B', value: 67.6, text: '67.6%', tone: 'grey' },
    ] },
    { title: 'AIME 2026 (no tools)', rows: [
      { label: 'Gemma 4 31B', value: 89.2, text: '89.2%', tone: 'blue' },
      { label: 'Gemma 4 E4B', value: 42.5, text: '42.5%', tone: 'red' },
      { label: 'Gemma 3 27B', value: 20.8, text: '20.8%', tone: 'grey' },
    ] },
    { title: 'LiveCodeBench v6', rows: [
      { label: 'Gemma 4 31B', value: 80.0, text: '80.0%', tone: 'blue' },
      { label: 'Gemma 4 E4B', value: 52.0, text: '52.0%', tone: 'red' },
      { label: 'Gemma 3 27B', value: 29.1, text: '29.1%', tone: 'grey' },
    ] },
    { title: 'GPQA Diamond', rows: [
      { label: 'Gemma 4 31B', value: 84.3, text: '84.3%', tone: 'blue' },
      { label: 'Gemma 4 E4B', value: 58.6, text: '58.6%', tone: 'red' },
      { label: 'Gemma 3 27B', value: 42.4, text: '42.4%', tone: 'grey' },
    ] },
  ]"
/>

<p class="g-source">Source: Gemma 4 model card on Hugging Face (instruction-tuned; Gemma 3 27B without thinking).</p>

---
layout: content
kicker: Gemma 4
color: red
---

# What it can do

<div class="g-cards" style="--cols: 3">
  <div class="g-card blue">
    <h3>Multimodal</h3>
    <p>Text and images everywhere, video, and native audio on the smaller models.</p>
  </div>
  <div class="g-card red">
    <h3>140 languages</h3>
    <p>Built for a global audience.</p>
  </div>
  <div class="g-card yellow">
    <h3>Function calling</h3>
    <p>Native support for tools and agents.</p>
  </div>
  <div class="g-card green">
    <h3>Thinking modes</h3>
    <p>Configurable reasoning before it answers.</p>
  </div>
  <div class="g-card">
    <h3>System role</h3>
    <p>A real system prompt, no template tricks.</p>
  </div>
  <div class="g-card blue">
    <h3>Long context</h3>
    <p>128K tokens, up to 256K on the medium models.</p>
  </div>
</div>

---
layout: content
kicker: Gemma 4
color: red
---

# Small enough for the browser

<div class="g-stats" style="--cols: 3">
  <div class="g-stat"><b class="blue">1.1 GB</b><span>memory for E2B on mobile</span></div>
  <div class="g-stat"><b class="red">2.5 GB</b><span>memory for E4B on mobile</span></div>
  <div class="g-stat"><b class="green">128K</b><span>tokens of context on the small models</span></div>
</div>

<p class="lede" style="margin-top: 32px">E2B and E4B are built for phones, Raspberry Pi and the browser. They run offline.</p>

---
layout: content
kicker: Gemma 4
color: red
---

# A translator on a Raspberry Pi

<div class="g-media">
  <video class="g-video" src="/community/translator.mp4" autoplay loop muted playsinline></video>
  <ul class="g-facts">
    <li><b>Raspberry Pi 5</b><span>8 GB of RAM</span></li>
    <li><b>Gemma 4 E2B</b><span>running on LiteRT-LM</span></li>
    <li><b>Fully offline</b><span>no internet after setup</span></li>
    <li><b>3D-printed case</b><span>STL files in the repo</span></li>
  </ul>
</div>

<p class="g-source">Gemma Translator · github.com/google-gemma/gemma-translator · Apache 2.0</p>

<!--
Voice in, Gemma translates, voice out. Speech-to-text and text-to-speech use Moonshine. Same model family and same runtime as the browser demo.
-->

---
layout: content
kicker: Gemma 4
color: red
---

# Gemma runs everywhere

<div class="g-cards compact" style="--cols: 3">
  <div class="g-card blue">
    <div class="head"><logos-chrome class="ico" /><h3>Browser</h3></div>
    <p>LiteRT-LM JS on WebGPU, and Transformers.js.</p>
  </div>
  <div class="g-card green">
    <div class="head"><logos-android-icon class="ico" /><h3>Phones</h3></div>
    <p>LiteRT-LM on Android and iOS, with E2B and E4B mobile checkpoints.</p>
  </div>
  <div class="g-card red">
    <div class="head"><logos-raspberry-pi class="ico" /><h3>Raspberry Pi</h3></div>
    <p>Gemma 4 E2B, plus MediaPipe gesture recognition and object detection.</p>
  </div>
  <div class="g-card yellow">
    <div class="head"><carbon-laptop class="ico" /><h3>Laptops</h3></div>
    <p>Ollama, llama.cpp, LM Studio and MLX.</p>
  </div>
  <div class="g-card">
    <div class="head"><logos-docker-icon class="ico" /><h3>Containers and cloud</h3></div>
    <p>Docker, Cloud Run and Workers AI.</p>
  </div>
  <div class="g-card blue">
    <div class="head"><carbon-satellite class="ico" /><h3>Space</h3></div>
    <p>NASA and Starcloud have run Gemma in orbit.</p>
  </div>
</div>

<p class="g-source">Source: Awesome Gemma · github.com/google-gemma/awesome-gemma</p>

<!--
MediaPipe on a Pi: google-ai-edge/mediapipe-samples has raspberry_pi folders for gesture_recognizer, object_detection and hand_landmarker (Python, Pi camera or USB camera).
-->

---
layout: content
kicker: Gemma 4
color: red
---

# Built by the community

<div class="g-show">
  <div class="g-show-item">
    <video src="/community/aiventure.mp4" autoplay loop muted playsinline></video>
    <h3>AIventure</h3>
    <p>An Angular and Phaser game where Gemma and Gemini drive NPCs and puzzles.</p>
  </div>
  <div class="g-show-item">
    <video class="tall" src="/community/retriever.mp4" autoplay loop muted playsinline></video>
    <h3>Retriever</h3>
    <p>Search photos and documents on your phone. EmbeddingGemma on LiteRT-LM.</p>
  </div>
  <div class="g-show-item text">
    <div class="icons"><logos-chrome class="ico" /></div>
    <h3>In the browser</h3>
    <p>Gemma 4 Browser Extension, a local agent on WebGPU. WisprGemma, voice dictation with Gemma 4 E2B.</p>
  </div>
</div>

<p class="g-source">Source: Awesome Gemma · github.com/google-gemma/awesome-gemma</p>

---
layout: section
n: '04'
color: yellow
---

# LiteRT-LM

<p>Run LLMs on-device, everywhere</p>

---
layout: content
kicker: LiteRT-LM
color: yellow
---

# What is LiteRT-LM?

<p class="lede">The production-ready orchestration layer to run LLMs with LiteRT.</p>

<div class="g-chips big" style="margin-top: 20px">
  <span>Web</span>
  <span>Android</span>
  <span>iOS</span>
  <span>Python</span>
  <span>C++</span>
  <span>Flutter</span>
  <span>CLI</span>
</div>

<p class="lede" style="margin-top: 36px">GPU and NPU acceleration · vision and audio · tool use</p>

---
layout: content
kicker: LiteRT-LM
color: yellow
---

# On the web

<div class="g-cards" style="--cols: 3">
  <div class="g-card blue">
    <logos-webgpu class="ico" />
    <h3>WebGPU</h3>
    <p>JavaScript and TypeScript APIs accelerated by the GPU.</p>
  </div>
  <div class="g-card yellow">
    <carbon-machine-learning-model class="ico" />
    <h3>.litertlm files</h3>
    <p>One file per model, such as the E2B <code>-gpu</code> build.</p>
  </div>
  <div class="g-card green">
    <logos-hugging-face-icon class="ico" />
    <h3>Load from anywhere</h3>
    <p>A URL, a <code>hf://</code> URI, a File or Blob, or a stream.</p>
  </div>
</div>

---
layout: code
kicker: LiteRT-LM
color: yellow
ctx: terminal
---

```bash
npm i --save @litert-lm/core
```

```ts
// or straight from a CDN
import * as litertlm from
  'https://cdn.jsdelivr.net/npm/@litert-lm/core/+esm';
```

---
layout: code
kicker: LiteRT-LM
color: yellow
ctx: ts
---

```ts {1|3-6|all}
import { Engine } from '@litert-lm/core';

const engine = await Engine.create({
  model: 'hf://litert-community/gemma-4-E2B-it-litert-lm',
  mainExecutorSettings: { maxNumTokens: 8192 },
});
```

<!--
The first call downloads the weights and can take several seconds. Gated models need a user's own Hugging Face token (accessToken), never one embedded in the page.
-->

---
layout: code
kicker: LiteRT-LM
color: yellow
ctx: ts
---

```ts
const conversation = await engine.createConversation({
  preface: {
    messages: [{
      role: 'system',
      content: 'You are a concise coding assistant.',
    }],
  },
});
```

---
layout: code
kicker: LiteRT-LM
color: yellow
ctx: ts
---

```ts
const response = await conversation.sendMessage(
  'What is the capital of France?'
);

console.log(response.content[0].text);
```

---
layout: code
kicker: LiteRT-LM
color: yellow
ctx: ts
---

```ts {1|3-9|all}
const stream = conversation.sendMessageStreaming(prompt);

for await (const chunk of stream) {
  for (const item of chunk.content) {
    if (item.type === 'text') {
      output += item.text;
    }
  }
}
```

<p>Stop early with <code>conversation.cancel()</code>, or just <code>break</code> out of the loop.</p>

---
layout: code
kicker: LiteRT-LM
color: yellow
ctx: ts
---

```ts
const conversation = await engine.createConversation({
  sessionConfig: {
    maxOutputTokens: 2048,
    samplerParams: {
      type: SamplerType.TOP_P,
      temperature: 0.7, p: 0.9, k: 40,
    },
  },
});
```

---
layout: code
kicker: LiteRT-LM
color: yellow
ctx: ts
---

```ts
const conversation = await engine.createConversation({
  preface: { extra_context: { enable_thinking: true } },
});

const response = await conversation.sendMessage(prompt);

response.channels?.['thought']; // the reasoning
response.content;               // the answer
```

---
layout: section
n: '05'
color: blue
---

# Angular + LiteRT-LM

<p>Streaming a local LLM into signals</p>

---
layout: content
kicker: Angular demo
color: blue
---

# The architecture

<Flow
  :steps="[
    { label: 'Chat component', sub: 'template', tone: 'red' },
    { label: 'LlmService', sub: 'signals', tone: 'red' },
    { label: 'Engine', sub: '@litert-lm/core', tone: 'green' },
    { label: 'Gemma 4', sub: '.litertlm on WebGPU', tone: 'yellow' },
  ]"
  :groups="[
    { from: 0, to: 1, label: 'Angular', tone: 'red' },
    { from: 2, to: 3, label: 'On the user\'s device', tone: 'green' },
  ]"
/>

<p class="lede" style="margin-top: 44px">No backend. No API key. The prompt never leaves the browser.</p>

---
layout: code
kicker: Angular demo
color: blue
ctx: angular
---

```ts {1-2|3-4|6-11|all}
@Injectable({ providedIn: 'root' })
export class LlmService {
  readonly status = signal<'idle' | 'loading' | 'ready'>('idle');
  conversation?: Conversation;

  async load(model: string) {
    this.status.set('loading');
    const engine = await Engine.create({ model });
    this.conversation = await engine.createConversation();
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

```ts {1|3-5|7-12|all}
readonly answer = signal('');

async ask(prompt: string) {
  this.answer.set('');
  const stream = this.conversation!.sendMessageStreaming(prompt);

  for await (const chunk of stream) {
    for (const item of chunk.content) {
      if (item.type !== 'text') continue;
      this.answer.update((a) => a + item.text);
    }
  }
}
```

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

<div class="g-cards" style="--cols: 2">
  <div class="g-card blue">
    <h3>WebGPU is required</h3>
    <p>Check <code>navigator.gpu</code> and offer a fallback.</p>
  </div>
  <div class="g-card yellow">
    <h3>The first load is big</h3>
    <p>Show progress, and make sure the model is cached.</p>
  </div>
  <div class="g-card green">
    <h3>Memory is limited</h3>
    <p>Create one Engine and call <code>engine.delete()</code> when you're done.</p>
  </div>
  <div class="g-card red">
    <h3>Tokens are public</h3>
    <p>Never embed your own Hugging Face token in the page.</p>
  </div>
</div>

---
layout: demo
color: blue
---

<div class="g-demo-body">
  <h1>Angular + Gemma 4</h1>
  <ul class="g-list">
    <li>Load Gemma 4 in the browser</li>
    <li>Stream an answer token by token</li>
    <li>Turn Wi-Fi off and ask again</li>
    <li>Check tokens per second</li>
  </ul>
</div>

<!--
Live demo from the separate Angular repo. Have the model already cached before going on stage, and keep a screenshot as a fallback.
-->

---
layout: content
kicker: Takeaways
color: blue
---

# Takeaways

<ul class="g-list">
  <li>On-device ML means low latency, offline use and privacy</li>
  <li>MediaPipe gives you ready-made vision, audio and text tasks</li>
  <li>Gemma 4 and LiteRT-LM bring LLMs into a browser tab</li>
  <li>Angular signals make streaming the answer a few lines</li>
</ul>

---
layout: content
kicker: Resources
color: blue
---

# Resources

<div class="g-links">
  <div><b>LiteRT-LM for the web</b><span>developers.google.com/edge/litert-lm/js</span></div>
  <div><b>MediaPipe solutions</b><span>developers.google.com/edge/mediapipe/solutions</span></div>
  <div><b>MediaPipe samples</b><span>google-ai-edge.github.io/mediapipe-samples-web</span></div>
  <div><b>Gemma 4</b><span>deepmind.google/models/gemma</span></div>
  <div><b>Web models</b><span>huggingface.co/litert-community</span></div>
  <div><b>LiteRT-LM chat demo</b><span>google-ai-edge.github.io/LiteRT-LM/web_demos/chat</span></div>
</div>

---
layout: thanks
---

<p class="kicker">Thank you</p>
<h1>Questions?</h1>
<div class="links">
  <div><b>Speaker</b>Nicolas Molina · Google Developer Expert</div>
  <div><b>Web</b>nicobytes.com</div>
  <div><b>Social</b>@nicobytes</div>
</div>
