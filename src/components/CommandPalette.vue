<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'

export interface PaletteCommand {
  id: string
  group: string
  label: string
  hint?: string
  lang?: string
  run: () => void | Promise<void>
}

const props = defineProps<{
  open: boolean
  commands: PaletteCommand[]
  title: string
  placeholder: string
  empty: string
  hint: string
}>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const query = ref('')
const selected = ref(0)
const input = ref<HTMLInputElement | null>(null)
let returnFocus: HTMLElement | null = null

function normalize(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

const results = computed(() => {
  const q = normalize(query.value.trim())
  return q ? props.commands.filter((c) => normalize(`${c.label} ${c.group} ${c.hint ?? ''}`).includes(q)) : props.commands
})
const groups = computed(() => {
  const out: { name: string; items: { cmd: PaletteCommand; index: number }[] }[] = []
  results.value.forEach((cmd, index) => {
    const last = out[out.length - 1]
    if (last && last.name === cmd.group) last.items.push({ cmd, index })
    else out.push({ name: cmd.group, items: [{ cmd, index }] })
  })
  return out
})

watch(query, () => (selected.value = 0))
watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
      query.value = ''
      selected.value = 0
      await nextTick()
      input.value?.focus()
    } else {
      returnFocus?.focus()
    }
  },
)

function close(): void {
  emit('update:open', false)
}
async function run(cmd: PaletteCommand | undefined): Promise<void> {
  if (!cmd) return
  close()
  await nextTick()
  await cmd.run()
}
function onKey(event: KeyboardEvent): void {
  const count = results.value.length
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
  } else if (event.key === 'ArrowDown' && count) {
    event.preventDefault()
    selected.value = (selected.value + 1) % count
  } else if (event.key === 'ArrowUp' && count) {
    event.preventDefault()
    selected.value = (selected.value - 1 + count) % count
  } else if (event.key === 'Enter') {
    event.preventDefault()
    void run(results.value[selected.value])
  } else if (event.key === 'Tab') {
    event.preventDefault() // focus stays in the dialog
  }
}
</script>

<template>
  <Transition name="palette">
    <div v-if="props.open" class="palette-backdrop" @mousedown.self="close">
      <div class="palette" role="dialog" aria-modal="true" :aria-label="props.title" @keydown="onKey">
        <div class="palette__search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4 4" /></svg>
          <input
            ref="input"
            v-model="query"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            :aria-activedescendant="results.length ? `palette-item-${selected}` : undefined"
            :placeholder="props.placeholder"
            :aria-label="props.placeholder"
            autocomplete="off"
            spellcheck="false"
          />
          <kbd>Esc</kbd>
        </div>

        <ul id="palette-list" class="palette__list" role="listbox" :aria-label="props.title">
          <template v-for="g in groups" :key="g.name">
            <li class="palette__group" role="presentation">{{ g.name }}</li>
            <li
              v-for="item in g.items"
              :id="`palette-item-${item.index}`"
              :key="item.cmd.id"
              role="option"
              class="palette__item"
              :class="{ 'is-selected': item.index === selected }"
              :aria-selected="item.index === selected"
              @mousemove="selected = item.index"
              @click="run(item.cmd)"
            >
              <span :lang="item.cmd.lang">{{ item.cmd.label }}</span>
              <span v-if="item.cmd.hint" class="palette__hint">{{ item.cmd.hint }}</span>
            </li>
          </template>
          <li v-if="!results.length" class="palette__empty" role="presentation">{{ props.empty }}</li>
        </ul>

        <p class="palette__footer">{{ props.hint }}</p>
      </div>
    </div>
  </Transition>
</template>
