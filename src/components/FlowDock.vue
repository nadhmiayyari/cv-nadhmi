<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Lang } from '../i18n'

export interface DockStop {
  id: string
  label: string
}

const props = defineProps<{
  stops: DockStop[]
  initials: string
  name: string
  lang: Lang
  navLabel: string
  langLabel: string
  topLabel: string
  paletteLabel: string
  shortcut: string
}>()

const emit = defineEmits<{ 'update:lang': [value: Lang]; openPalette: [] }>()

// Position of the reader along the pipeline: -1 before the first section, i + fraction between stop i and i + 1.
const position = ref(-1)
// Share of the page already read, for the ring around the initials.
const readShare = ref(0)

let frame = 0
function measure(): void {
  frame = 0
  const marker = window.scrollY + window.innerHeight * 0.35
  const tops = props.stops.map((s) => {
    const el = document.getElementById(s.id)
    return el ? el.getBoundingClientRect().top + window.scrollY : Number.POSITIVE_INFINITY
  })
  const max = document.documentElement.scrollHeight - window.innerHeight
  readShare.value = max > 0 ? Math.min(1, window.scrollY / max) : 0

  if (max > 0 && window.scrollY >= max - 2) {
    position.value = props.stops.length - 1
    return
  }
  let p = -1
  for (let i = 0; i < tops.length; i++) {
    const top = tops[i] ?? Number.POSITIVE_INFINITY
    if (marker < top) break
    const next = tops[i + 1] ?? Number.POSITIVE_INFINITY
    p = Number.isFinite(next) ? i + Math.min(1, (marker - top) / (next - top)) : i
  }
  position.value = p
}
function onScroll(): void {
  if (!frame) frame = requestAnimationFrame(measure)
}

onMounted(() => {
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame) cancelAnimationFrame(frame)
})

const active = computed(() => (position.value < 0 ? -1 : Math.floor(position.value)))
function fill(i: number): number {
  return Math.max(0, Math.min(1, position.value - i))
}
</script>

<template>
  <header class="dock-wrap">
    <nav class="dock" :aria-label="props.navLabel">
      <a href="#top" class="dock__brand" :style="{ '--read': readShare }" :aria-label="`${props.name} — ${props.topLabel}`">
        <span class="dock__ring" aria-hidden="true"></span>
        <span class="dock__initials">{{ props.initials }}</span>
      </a>

      <ol class="dock__flow">
        <li v-for="(stop, i) in props.stops" :key="stop.id" class="dock__stop" :class="{ 'is-active': i === active, 'is-passed': i < active }">
          <a :href="`#${stop.id}`" :aria-current="i === active ? 'location' : undefined">
            <span class="dock__node" aria-hidden="true"></span>
            <span class="dock__label">{{ stop.label }}</span>
          </a>
          <span v-if="i < props.stops.length - 1" class="dock__pipe" aria-hidden="true">
            <span class="dock__pipe-fill" :style="{ transform: `scaleX(${fill(i)})` }"></span>
          </span>
        </li>
      </ol>

      <button type="button" class="dock__palette" :aria-label="props.paletteLabel" aria-haspopup="dialog" @click="emit('openPalette')">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></svg>
        <kbd>{{ props.shortcut }}</kbd>
      </button>

      <div class="dock__lang" role="group" :aria-label="props.langLabel" :data-lang="props.lang">
        <span class="dock__lang-thumb" aria-hidden="true"></span>
        <button type="button" lang="fr" :aria-pressed="props.lang === 'fr'" @click="emit('update:lang', 'fr')">FR</button>
        <button type="button" lang="en" :aria-pressed="props.lang === 'en'" @click="emit('update:lang', 'en')">EN</button>
      </div>
    </nav>
  </header>
</template>
