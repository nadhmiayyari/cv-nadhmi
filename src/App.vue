<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import RichText from './components/RichText.vue'
import Icon from './components/Icon.vue'
import HeroFlow from './components/HeroFlow.vue'
import FlowChain from './components/FlowChain.vue'
import ContactSection from './components/ContactSection.vue'
import { content, lang } from './i18n'

const c = computed(() => content.value)

type Mode = 'essentiel' | 'technique'
const MODE_KEY = 'cv-mode'

function readMode(): Mode {
  try {
    return localStorage.getItem(MODE_KEY) === 'technique' ? 'technique' : 'essentiel'
  } catch {
    return 'essentiel'
  }
}

const mode = ref<Mode>(readMode())
watch(mode, (value) => {
  try {
    localStorage.setItem(MODE_KEY, value)
  } catch {
    /* stockage indisponible : le choix vaut pour cette visite seulement */
  }
})

const menuOpen = ref(false)
const links = computed(() => [
  { href: '#projets', label: c.value.ui.navProjects },
  { href: '#parcours', label: c.value.ui.navCareer },
  { href: '#competences', label: c.value.ui.navSkills },
])
const year = new Date().getFullYear()
const initials = computed(() => c.value.profile.name.split(' ').map((p) => p[0]).join(''))
</script>

<template>
  <header class="topbar">
    <nav class="container topbar__inner" :aria-label="c.ui.navLabel">
      <a href="#top" class="brand"><span class="brand__mark">{{ initials }}</span>{{ c.profile.name }}</a>
      <div class="topbar__right">
        <div class="lang" role="group" :aria-label="c.ui.langLabel">
          <button type="button" lang="fr" :aria-pressed="lang === 'fr'" @click="lang = 'fr'">FR</button>
          <button type="button" lang="en" :aria-pressed="lang === 'en'" @click="lang = 'en'">EN</button>
        </div>
        <button class="menu-btn" type="button" :aria-expanded="menuOpen" aria-controls="menu" @click="menuOpen = !menuOpen">{{ c.ui.menu }}</button>
      </div>
      <ul id="menu" :class="['menu', { 'is-open': menuOpen }]">
        <li v-for="l in links" :key="l.href"><a :href="l.href" @click="menuOpen = false">{{ l.label }}</a></li>
        <li><a href="#contact" class="btn btn--small" @click="menuOpen = false">{{ c.ui.contactMe }}</a></li>
      </ul>
    </nav>
  </header>

  <main id="top">
    <!-- En-tête -->
    <section class="hero">
      <div class="container hero__grid">
        <div class="hero__text">
          <p class="hero__hello">{{ c.ui.hello }}</p>
          <h1 class="hero__name">{{ c.profile.name }}</h1>
          <p class="hero__role">{{ c.profile.role }}</p>
          <p class="hero__summary">{{ c.profile.summary }}</p>
          <div class="hero__actions">
            <a href="#projets" class="btn btn--light">{{ c.ui.seeProjects }}</a>
            <a href="#contact" class="btn btn--ghost">{{ c.ui.contactMe }}</a>
          </div>
        </div>
        <HeroFlow :aria-label="c.ui.flowAria" :erp-label="c.ui.flowErp" :api-label="c.ui.flowApi" />
      </div>
    </section>

    <!-- Expertises -->
    <section class="expertise" :aria-label="c.ui.expertiseAria">
      <div class="container"><div class="expertise__grid">
        <article v-for="e in c.expertise" :key="e.title" class="expertise__item">
          <span class="expertise__icon"><Icon :name="e.icon" /></span>
          <h2>{{ e.title }}</h2>
          <p>{{ e.text }}</p>
        </article>
      </div></div>
    </section>

    <!-- Projets -->
    <section id="projets" class="section" aria-labelledby="projets-title">
      <div class="container">
        <h2 id="projets-title" class="section-title">{{ c.ui.projectsTitle }}</h2>
        <p class="section-lead">{{ c.ui.projectsLead }}</p>
        <div class="projects">
          <article v-for="p in c.projects" :key="p.title" class="project">
            <p class="project__company">{{ p.company }}</p>
            <h3 class="project__title">{{ p.title }}</h3>
            <FlowChain :steps="p.flow" :label="c.ui.chainAria" />
            <dl class="project__body">
              <dt>{{ c.ui.problem }}</dt>
              <dd>{{ p.problem }}</dd>
              <dt>{{ c.ui.solution }}</dt>
              <dd>{{ p.solution }}</dd>
            </dl>
            <details class="project__more">
              <summary>{{ c.ui.techDetail }}</summary>
              <ul>
                <li v-for="(t, i) in p.tech" :key="i"><RichText :text="t" /></li>
              </ul>
            </details>
            <ul class="tags">
              <li v-for="t in p.tags" :key="t">{{ t }}</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- Parcours -->
    <section id="parcours" class="section section--tint" aria-labelledby="parcours-title">
      <div class="container container--narrow">
        <div class="switch-bar">
          <h2 id="parcours-title" class="section-title">{{ c.ui.careerTitle }}</h2>
          <div class="switch" role="group" :aria-label="c.ui.levelAria">
            <button type="button" :aria-pressed="mode === 'essentiel'" @click="mode = 'essentiel'">{{ c.ui.modeEssential }}</button>
            <button type="button" :aria-pressed="mode === 'technique'" @click="mode = 'technique'">{{ c.ui.modeTech }}</button>
          </div>
        </div>

        <ol class="timeline">
          <li v-for="exp in c.experiences" :key="exp.company + exp.project" class="job">
            <p v-if="exp.period" class="job__period">{{ exp.period }}</p>
            <h3 class="job__company">
              {{ exp.company }}<span v-if="exp.client" class="job__client">{{ c.ui.clientPrefix }} {{ exp.client }}</span>
            </h3>
            <p class="job__role">{{ exp.role }}</p>
            <p class="job__project">{{ exp.project }}</p>
            <p class="job__context">{{ exp.context }}</p>

            <ul class="tasks">
              <li v-for="task in exp.tasks" :key="task.title" class="task">
                <h4>{{ task.title }}</h4>
                <p class="task__why">{{ task.why }}</p>
                <Transition name="reveal">
                  <ul v-show="mode === 'technique'" class="task__tech">
                    <li v-for="(t, i) in task.tech" :key="i"><RichText :text="t" /></li>
                  </ul>
                </Transition>
              </li>
            </ul>

            <ul class="tags tags--quiet" :aria-label="c.ui.stackAria">
              <li v-for="s in exp.stack" :key="s">{{ s }}</li>
            </ul>
          </li>
        </ol>
      </div>
    </section>

    <!-- Compétences -->
    <section id="competences" class="section" aria-labelledby="competences-title">
      <div class="container">
        <h2 id="competences-title" class="section-title">{{ c.ui.skillsTitle }}</h2>
        <div class="skills">
          <div v-for="s in c.skills" :key="s.group" class="skills__group">
            <h3>{{ s.group }}</h3>
            <ul class="tags">
              <li v-for="item in s.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <ContactSection />
  </main>

  <footer class="footer">
    <div class="container">© {{ year }} {{ c.profile.name }}</div>
  </footer>
</template>
