<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import Icon from './Icon.vue'
import { content } from '../i18n'

const c = computed(() => content.value)
const form = reactive({ name: '', company: '', message: '' })
const showError = ref(false)

function send() {
  if (!form.name.trim() || !form.message.trim()) {
    showError.value = true
    return
  }
  showError.value = false
  const who = form.company ? `${form.name} (${form.company})` : form.name
  const subject = `${c.value.ui.mailSubject} : ${who}`
  const body = `${form.message}\n\n${form.name}${form.company ? '\n' + form.company : ''}`
  window.location.href = `mailto:${c.value.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
</script>

<template>
  <section id="contact" class="contact-section" aria-labelledby="contact-title">
    <div class="container contact-grid">
      <div>
        <h2 id="contact-title" class="section-title on-dark">{{ c.ui.contactTitle }}</h2>
        <p class="contact-lead">{{ c.ui.contactLead }}</p>
        <ul class="contact-cards">
          <li v-if="c.profile.email">
            <a :href="`mailto:${c.profile.email}`"><Icon name="mail" /><span>{{ c.profile.email }}</span></a>
          </li>
          <li v-if="c.profile.phone">
            <a :href="`tel:${c.profile.phone.replace(/\s/g, '')}`"><Icon name="phone" /><span>{{ c.profile.phone }}</span></a>
          </li>
          <li v-if="c.profile.linkedin">
            <a :href="c.profile.linkedin" target="_blank" rel="noopener"><Icon name="linkedin" /><span>LinkedIn</span></a>
          </li>
          <li v-if="c.profile.github">
            <a :href="c.profile.github" target="_blank" rel="noopener"><Icon name="github" /><span>GitHub</span></a>
          </li>
          <li v-if="c.profile.location"><span class="contact-static"><Icon name="pin" /><span>{{ c.profile.location }}</span></span></li>
        </ul>
      </div>

      <form class="contact-form" novalidate @submit.prevent="send">
        <label>
          <span>{{ c.ui.formName }}</span>
          <input v-model="form.name" type="text" autocomplete="name" required />
        </label>
        <label>
          <span>{{ c.ui.formCompany }} <span class="optional">{{ c.ui.formOptional }}</span></span>
          <input v-model="form.company" type="text" autocomplete="organization" />
        </label>
        <label>
          <span>{{ c.ui.formMessage }}</span>
          <textarea v-model="form.message" rows="5" required></textarea>
        </label>
        <p v-if="showError" class="form-error" role="alert">{{ c.ui.formError }}</p>
        <button type="submit" class="btn btn--light">{{ c.ui.formSend }}</button>
        <p class="form-note">{{ c.ui.formNote }}</p>
      </form>
    </div>
  </section>
</template>
