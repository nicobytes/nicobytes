<script setup lang="ts">
// Section slides are full-bleed colour. Publish that colour on <html> so the
// letterbox bars around the 16:9 canvas match it instead of showing white.
import { watchEffect } from 'vue'
import { useNav } from '@slidev/client'

const { currentSlideRoute } = useNav()
const colors: Record<string, string> = {
  blue: '#1a73e8',
  green: '#188038',
  red: '#d93025',
  yellow: '#fbbc04',
}

watchEffect(() => {
  const fm = (currentSlideRoute.value?.meta as any)?.slide?.frontmatter ?? {}
  const bleed = fm.layout === 'section' ? colors[fm.color ?? 'blue'] : ''
  document.documentElement.style.setProperty('--g-bleed', bleed || '#ffffff')
})
</script>

<template><span hidden /></template>
