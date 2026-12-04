<script setup lang="ts">
// Code slide. `ctx` names where the snippet runs and shows a badge on the right.
defineProps<{
  kicker?: string
  color?: 'blue' | 'green' | 'red' | 'yellow'
  ctx?: 'angular' | 'terminal' | 'ts' | 'html' | 'py' | 'json' | 'express'
  // `title` is reserved by Slidev and never arrives as a prop.
  heading?: string
}>()
</script>

<template>
  <div class="slidev-layout g-content g-code">
    <header class="g-kicker" :class="`is-${color ?? 'blue'}`">
      <i /><span>{{ kicker }}</span>
      <div v-if="ctx" class="g-ctx">
        <logos-angular-icon v-if="ctx === 'angular'" />
        <carbon-terminal v-else-if="ctx === 'terminal'" />
        <logos-typescript-icon v-else-if="ctx === 'ts'" />
        <logos-python v-else-if="ctx === 'py'" />
        <carbon-json v-else-if="ctx === 'json'" />
        <carbon-code v-else-if="ctx === 'express'" />
        <carbon-code v-else />
        <span v-if="ctx === 'angular'">Angular</span>
        <span v-else-if="ctx === 'terminal'">Terminal</span>
        <span v-else-if="ctx === 'ts'">TypeScript</span>
        <span v-else-if="ctx === 'py'">Python</span>
        <span v-else-if="ctx === 'json'">JSON</span>
        <span v-else-if="ctx === 'express'">Express</span>
        <span v-else>HTML</span>
      </div>
    </header>
    <h2 v-if="heading" class="g-code-title">{{ heading }}</h2>
    <div class="g-body"><slot /></div>
    <footer class="g-foot">
      <span>A2UI</span>
      <span>@nicobytes</span>
      <span class="g-page">{{ $nav.currentPage }}</span>
    </footer>
  </div>
</template>
