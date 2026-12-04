<script setup lang="ts">
// Full-bleed colour slide that opens a part of the talk.
// `color`: blue | green | red | yellow. `n`: chapter number.
defineProps<{ n?: string; color?: 'blue' | 'green' | 'red' | 'yellow' }>()
</script>

<template>
  <div class="slidev-layout g-section" :class="`is-${color ?? 'blue'}`">
    <span v-if="n" class="g-section-n">{{ n }}</span>
    <div class="g-section-body"><slot /></div>
  </div>
</template>
