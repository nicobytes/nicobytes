<script setup lang="ts">
// Horizontal bar chart in plain HTML/CSS. Each group is revealed on click.
// `layout="grid"`: groups in `cols` columns, title above its bars.
// `layout="side"`: one group per row, title on the left.
type Tone = 'blue' | 'red' | 'yellow' | 'green' | 'grey'
defineProps<{
  groups: {
    title: string
    sub?: string
    tone?: Tone
    rows: { label: string; value: number; text?: string; tone?: Tone }[]
  }[]
  max: number
  cols?: number
  layout?: 'grid' | 'side'
}>()
</script>

<template>
  <div class="g-bars" :class="`is-${layout ?? 'grid'}`" :style="{ '--cols': cols ?? 1 }">
    <div v-for="g in groups" :key="g.title" v-click class="g-bars-group">
      <div class="g-bars-title">
        <b>{{ g.title }}</b>
        <small v-if="g.sub">{{ g.sub }}</small>
      </div>
      <div class="g-bars-rows">
        <div v-for="r in g.rows" :key="r.label" class="g-bar-row" :class="`is-${r.tone ?? g.tone ?? 'blue'}`">
          <span class="g-bar-label">{{ r.label }}</span>
          <span class="g-bar-track"><i :style="{ width: `${(r.value / max) * 100}%` }" /></span>
          <span class="g-bar-val">{{ r.text ?? r.value }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
