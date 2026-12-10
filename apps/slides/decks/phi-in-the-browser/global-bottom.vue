<script setup lang="ts">
// Letterbox follows the slide. The only gradient is the title wash.
import { watchEffect } from 'vue'
import { useNav } from '@slidev/client'

const { currentSlideRoute } = useNav()

watchEffect(() => {
  const fm = (currentSlideRoute.value?.meta as { slide?: { frontmatter?: Record<string, string> } })?.slide?.frontmatter ?? {}
  const layout = fm.layout
  // Thanks is a 40% black scrim over #fafafa → #969696. Cover wash starts at #ebf3fc.
  const bleed = layout === 'thanks' ? '#969696' : layout === 'cover' ? '#ebf3fc' : '#fafafa'
  document.documentElement.style.setProperty('--ms-bleed', bleed)
})
</script>

<template><span hidden /></template>
