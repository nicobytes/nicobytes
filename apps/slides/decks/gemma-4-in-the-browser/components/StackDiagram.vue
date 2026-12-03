<script setup lang="ts">
// Google AI Edge stack, top to bottom. Layers appear on click.
</script>

<template>
  <div class="g-stack">
    <div v-click class="layer apps">
      <span class="name">Your app</span>
      <span class="chip"><logos-angular-icon /> Angular</span>
      <span class="chip"><logos-chrome /> Chrome</span>
    </div>
    <div v-click class="layer split">
      <div class="half green">
        <span class="name">MediaPipe Tasks</span>
        <span class="desc">Ready-made vision, audio and text APIs</span>
      </div>
      <div class="half red">
        <span class="name">LiteRT-LM</span>
        <span class="desc">Orchestration layer for LLMs like Gemma</span>
      </div>
    </div>
    <div v-click class="layer yellow">
      <span class="name">LiteRT</span>
      <span class="desc">High-performance on-device runtime (formerly TensorFlow Lite)</span>
    </div>
    <div v-click class="layer hw">
      <span class="chip"><logos-webgpu /> WebGPU</span>
      <span class="chip"><carbon-chip /> CPU</span>
      <span class="chip"><carbon-chip /> GPU</span>
      <span class="chip"><carbon-chip /> NPU</span>
    </div>
  </div>
</template>
