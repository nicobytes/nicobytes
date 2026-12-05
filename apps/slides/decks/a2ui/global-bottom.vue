<script setup lang="ts">
// The area outside the 16:9 canvas follows the slide's own background.
import { watchEffect } from 'vue'
import { useNav } from '@slidev/client'

const { currentSlideRoute } = useNav()
const sections: Record<string, string> = {
  blue: '#1a73e8',
  green: '#188038',
  red: '#d93025',
  yellow: '#fbbc04',
}
const washes: Record<string, string> = {
  blue: '#e8f0fe',
  green: '#e6f4ea',
  red: '#fce8e6',
  yellow: '#fef7e0',
}

watchEffect(() => {
  const fm = (currentSlideRoute.value?.meta as any)?.slide?.frontmatter ?? {}
  const color = fm.color ?? 'blue'
  const bleed =
    fm.layout === 'section'
      ? sections[color]
      : fm.layout === 'demo'
        ? washes[color]
        : fm.layout === 'parlana'
          ? '#f6f4ef'
          : fm.stage === 'dark' || fm.layout === 'photo'
          ? '#121212'
          : '#ffffff'
  document.documentElement.style.setProperty('--g-bleed', bleed)
})
</script>

<template><span hidden /></template>
