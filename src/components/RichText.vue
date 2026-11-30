<script setup lang="ts">
import { computed } from 'vue'

// Affiche un texte où les passages entre `backticks` deviennent du code.
const props = defineProps<{ text: string }>()
const parts = computed(() =>
  props.text.split('`').map((value, i) => ({ value, code: i % 2 === 1 })),
)
</script>

<template>
  <span><template v-for="(p, i) in parts" :key="i"><code v-if="p.code">{{ p.value }}</code><template v-else>{{ p.value }}</template></template></span>
</template>
