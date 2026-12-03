<script setup lang="ts">
// Standard content slide: coloured kicker (section name) + slot + footer.
defineProps<{ kicker?: string; color?: 'blue' | 'green' | 'red' | 'yellow' }>()
</script>

<template>
  <div class="slidev-layout g-content">
    <header v-if="kicker" class="g-kicker" :class="`is-${color ?? 'blue'}`">
      <i /><span>{{ kicker }}</span>
    </header>
    <div class="g-body"><slot /></div>
    <footer class="g-foot">
      <span>Gemma 4 in the Browser</span>
      <span>@nicobytes</span>
      <span class="g-page">{{ $nav.currentPage }}</span>
    </footer>
  </div>
</template>
