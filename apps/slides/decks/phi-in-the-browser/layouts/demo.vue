<script setup lang="ts">
defineProps<{ kicker?: string; url?: string; color?: 'blue' | 'teal' | 'purple' | 'navy' }>()
</script>

<template>
  <div class="slidev-layout ms-demo">
    <div class="ms-demo-tag"><carbon-play /> Live demo</div>
    <slot />
    <a v-if="url" class="ms-demo-url" :href="`https://${url}`" target="_blank">{{ url }}</a>
  </div>
</template>
