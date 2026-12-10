<script setup lang="ts">
defineProps<{ kicker?: string; color?: 'blue' | 'teal' | 'purple' | 'navy' }>()
</script>

<template>
  <div class="slidev-layout ms-content">
    <header v-if="kicker" class="ms-kicker">
      <i /><span>{{ kicker }}</span>
    </header>
    <div class="ms-body"><slot /></div>
    <footer class="ms-foot">
      <span>Phi in the Browser</span>
      <span class="ms-page">{{ $nav.currentPage }}</span>
    </footer>
  </div>
</template>
