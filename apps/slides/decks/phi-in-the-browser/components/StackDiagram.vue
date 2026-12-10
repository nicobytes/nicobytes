<script setup lang="ts">
// On-device web stack for Phi, top to bottom. Layers appear on click.
</script>

<template>
  <div class="ms-stack">
    <div v-click class="layer apps">
      <span class="name">Your app</span>
      <span class="chip"><carbon-application /> Angular</span>
      <span class="chip"><carbon-application-web /> Edge</span>
    </div>
    <div v-click class="layer">
      <span class="name">Transformers.js</span>
      <span class="desc">text-generation. Phi chat, with the template applied for you.</span>
    </div>
    <div v-click class="layer">
      <span class="name">ONNX Runtime Web</span>
      <span class="desc">Microsoft's runtime. GenAI exports the Phi graph.</span>
    </div>
    <div v-click class="layer hw">
      <span class="chip"><carbon-chip /> WebGPU</span>
      <span class="chip">WebNN</span>
      <span class="chip"><carbon-chip /> CPU</span>
      <span class="chip"><carbon-chip /> NPU</span>
    </div>
  </div>
</template>
