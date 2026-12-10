<script setup lang="ts">
defineProps<{
  kicker?: string
  color?: 'blue' | 'teal' | 'purple' | 'navy'
  ctx?: 'angular' | 'terminal' | 'ts' | 'html'
  title?: string
}>()
</script>

<template>
  <div class="slidev-layout ms-content ms-code">
    <header class="ms-kicker">
      <i /><span>{{ kicker }}</span>
      <div v-if="ctx" class="ms-ctx">
        <carbon-application v-if="ctx === 'angular'" />
        <carbon-terminal v-else-if="ctx === 'terminal'" />
        <carbon-code v-else-if="ctx === 'ts'" />
        <carbon-code v-else />
        <span v-if="ctx === 'angular'">Angular</span>
        <span v-else-if="ctx === 'terminal'">Terminal</span>
        <span v-else-if="ctx === 'ts'">TypeScript</span>
        <span v-else>HTML</span>
      </div>
    </header>
    <h2 v-if="title" class="ms-code-title">{{ title }}</h2>
    <div class="ms-body"><slot /></div>
    <footer class="ms-foot">
      <span>Phi in the Browser</span>
      <span class="ms-page">{{ $nav.currentPage }}</span>
    </footer>
  </div>
</template>
