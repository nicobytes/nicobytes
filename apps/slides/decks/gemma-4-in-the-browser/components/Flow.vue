<script setup lang="ts">
// Horizontal flow of boxes joined by arrows. Used for the ML pipeline and the Angular architecture.
// `active`: indices to emphasise (the rest fade). `groups`: brackets under ranges of steps.
type Tone = 'blue' | 'red' | 'yellow' | 'green' | 'grey'
const props = defineProps<{
  steps: { label: string; sub?: string; tone?: Tone }[]
  active?: number[]
  groups?: { from: number; to: number; label: string; tone?: Tone }[]
}>()

const faded = (i: number) => !!props.active && !props.active.includes(i)
</script>

<template>
  <div class="g-flow" :style="{ '--cols': steps.length }">
    <div
      v-for="(s, i) in steps"
      :key="i"
      class="g-flow-step"
      :class="[`is-${s.tone ?? 'grey'}`, { 'is-faded': faded(i), 'has-arrow': i < steps.length - 1 }]"
      :style="{ gridColumn: i + 1, gridRow: 1 }"
    >
      <strong>{{ s.label }}</strong>
      <small v-if="s.sub">{{ s.sub }}</small>
    </div>
    <div
      v-for="(g, i) in groups"
      :key="`g${i}`"
      class="g-flow-group"
      :class="`is-${g.tone ?? 'blue'}`"
      :style="{ gridColumn: `${g.from + 1} / ${g.to + 2}`, gridRow: 2 }"
    >
      {{ g.label }}
    </div>
  </div>
</template>
