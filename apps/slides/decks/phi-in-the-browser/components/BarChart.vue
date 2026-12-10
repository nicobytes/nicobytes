<script setup lang="ts">
type Tone = 'blue' | 'teal' | 'purple' | 'navy' | 'grey'
const props = defineProps<{
  groups: {
    title: string
    sub?: string
    tone?: Tone
    target?: number
    callout?: string
    rows: { label: string; value: number; text?: string; tone?: Tone }[]
  }[]
  max: number
  cols?: number
  layout?: 'grid' | 'side'
}>()

function tip(g: { rows: { value: number }[] }) {
  return (g.rows[0]?.value ?? 0) / props.max
}
</script>

<template>
  <div class="ms-bars" :class="`is-${layout ?? 'grid'}`" :style="{ '--cols': cols ?? 1 }">
    <div v-for="g in groups" :key="g.title" v-click class="ms-bars-group" :class="{ 'has-callout': g.callout }">
      <div class="ms-bars-title">
        <b>{{ g.title }}</b>
        <small v-if="g.sub">{{ g.sub }}</small>
      </div>
      <div class="ms-bars-rows">
        <div v-if="g.callout" class="ms-callout" :style="{ '--tip': tip(g) }">{{ g.callout }}</div>
        <div v-for="r in g.rows" :key="r.label" class="ms-bar-row" :class="`is-${r.tone ?? g.tone ?? 'blue'}`">
          <span class="ms-bar-label">{{ r.label }}</span>
          <span class="ms-bar-track">
            <i :style="{ width: `${(r.value / max) * 100}%` }" />
            <em v-if="g.target != null" class="ms-target" :style="{ left: `${(g.target / max) * 100}%` }" />
          </span>
          <span class="ms-bar-val">{{ r.text ?? r.value }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
