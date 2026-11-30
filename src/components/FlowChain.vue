<script setup lang="ts">
defineProps<{ steps: string[]; label: string }>()
</script>

<template>
  <ol class="chain" :aria-label="label">
    <li v-for="(s, i) in steps" :key="i" class="chain__step">
      <span class="chain__node">{{ s }}</span>
      <svg v-if="i < steps.length - 1" class="chain__arrow" viewBox="0 0 18 10" aria-hidden="true">
        <path d="M1 5h14M11 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </li>
  </ol>
</template>
