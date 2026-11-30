import { computed, ref, watch } from 'vue'
import { fr } from './data/fr'
import { en } from './data/en'

export type Lang = 'fr' | 'en'
const STORAGE_KEY = 'cv-lang'

// Langue choisie par le visiteur, sinon celle de son navigateur.
function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    /* stockage indisponible */
  }
  return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

export const lang = ref<Lang>(initialLang())
export const content = computed(() => (lang.value === 'fr' ? fr : en))

function applyDocument() {
  document.documentElement.lang = lang.value
  document.title = content.value.ui.metaTitle
  document.querySelector('meta[name="description"]')?.setAttribute('content', content.value.ui.metaDescription)
}

watch(lang, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    /* le choix vaut pour cette visite seulement */
  }
  applyDocument()
})

applyDocument()
