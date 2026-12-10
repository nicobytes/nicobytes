<script setup lang="ts">
defineProps<{ n?: string; color?: 'blue' | 'teal' | 'purple' | 'navy' }>()
</script>

<template>
  <div class="slidev-layout ms-section">
    <div class="ms-section-card">
      <span v-if="n" class="ms-section-n">{{ n }}</span>
      <div class="ms-section-body"><slot /></div>
    </div>
  </div>
</template>
