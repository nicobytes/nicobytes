<script setup lang="ts">
type Tone = 'blue' | 'teal' | 'purple' | 'navy' | 'grey'
const props = defineProps<{
  steps: { label: string; sub?: string; tone?: Tone }[]
  active?: number[]
  groups?: { from: number; to: number; label: string; tone?: Tone }[]
}>()

const faded = (i: number) => !!props.active && !props.active.includes(i)
</script>

<template>
  <div class="ms-flow" :style="{ '--cols': steps.length }">
    <div
      v-for="(s, i) in steps"
      :key="i"
      class="ms-flow-step"
      :class="[`is-${s.tone ?? 'grey'}`, { 'is-faded': faded(i), 'has-arrow': i < steps.length - 1 }]"
      :style="{ gridColumn: i + 1, gridRow: 1 }"
    >
      <strong>{{ s.label }}</strong>
      <small v-if="s.sub">{{ s.sub }}</small>
    </div>
    <div
      v-for="(g, i) in groups"
      :key="`g${i}`"
      class="ms-flow-group"
      :class="`is-${g.tone ?? 'blue'}`"
      :style="{ gridColumn: `${g.from + 1} / ${g.to + 2}`, gridRow: 2 }"
    >
      {{ g.label }}
    </div>
  </div>
</template>
