<script setup lang="ts">
// Code slide. `ctx` names where the snippet runs and shows a badge on the right.
defineProps<{
  kicker?: string
  color?: 'blue' | 'green' | 'red' | 'yellow'
  ctx?: 'angular' | 'terminal' | 'ts' | 'html'
  title?: string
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
        <carbon-code v-else />
        <span v-if="ctx === 'angular'">Angular</span>
        <span v-else-if="ctx === 'terminal'">Terminal</span>
        <span v-else-if="ctx === 'ts'">TypeScript</span>
        <span v-else>HTML</span>
      </div>
    </header>
    <h2 v-if="title" class="g-code-title">{{ title }}</h2>
    <div class="g-body"><slot /></div>
    <footer class="g-foot">
      <span>Gemma 4 in the Browser</span>
      <span>@nicobytes</span>
      <span class="g-page">{{ $nav.currentPage }}</span>
    </footer>
  </div>
</template>
