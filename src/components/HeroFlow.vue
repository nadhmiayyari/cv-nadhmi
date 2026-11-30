<script setup lang="ts">
import { computed } from 'vue'

// Schéma animé d'un flux de données : du SI jusqu'aux écrans.
const props = defineProps<{ ariaLabel: string; erpLabel: string; apiLabel: string }>()
const nodes = computed(() => [
  { x: 30, y: 60, w: 140, label: props.erpLabel },
  { x: 300, y: 40, w: 140, label: 'Kafka', accent: true },
  { x: 180, y: 190, w: 140, label: 'Spring Boot' },
  { x: 360, y: 250, w: 170, label: props.apiLabel },
  { x: 120, y: 350, w: 140, label: 'Angular / Vue', accent: true },
])
const paths = [
  'M170,84 C235,84 235,64 300,64',
  'M370,88 C370,145 250,135 250,190',
  'M320,214 C345,214 335,274 360,274',
  'M445,298 C445,380 330,374 260,374',
]
</script>

<template>
  <svg class="hero-flow" viewBox="0 0 560 430" role="img" :aria-label="ariaLabel">
    <defs>
      <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.5" r="1.5" fill="#8ec5ff" opacity="0.18" />
      </pattern>
    </defs>
    <rect width="560" height="430" fill="url(#dots)" />

    <path v-for="(d, i) in paths" :key="'p' + i" :d="d" class="hero-flow__line" />

    <g v-for="(d, i) in paths" :key="'m' + i" class="hero-flow__pulse">
      <circle r="4.5">
        <animateMotion :path="d" dur="2.6s" :begin="`-${i * 0.65}s`" repeatCount="indefinite" />
      </circle>
    </g>

    <g v-for="n in nodes" :key="n.x">
      <rect :x="n.x" :y="n.y" :width="n.w" height="48" rx="12" :class="['hero-flow__node', { 'is-accent': n.accent }]" />
      <text :x="n.x + n.w / 2" :y="n.y + 30" text-anchor="middle" class="hero-flow__label">{{ n.label }}</text>
    </g>
  </svg>
</template>
