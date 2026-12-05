<script setup lang="ts">
// Hand-off slide for live demos. `url` is the link. `label` is the short pill when the host is too long to read.
defineProps<{ kicker?: string; url?: string; label?: string; color?: 'blue' | 'green' | 'red' | 'yellow' }>()
</script>

<template>
  <div class="slidev-layout g-demo" :class="`is-${color ?? 'blue'}`">
    <div class="g-demo-tag"><carbon-play-filled-alt /> Demo en vivo</div>
    <div class="g-demo-body"><slot /></div>
    <a v-if="url" class="g-demo-url" :href="`https://${url}`" target="_blank">{{ label ?? url }}</a>
    <div class="g-dots" aria-hidden="true"><i /><i /><i /><i /></div>
  </div>
</template>
