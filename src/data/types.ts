export interface Task {
  title: string
  why: string
  tech: string[]
}

export interface Experience {
  company: string
  client?: string
  role: string
  period: string
  project: string
  context: string
  tasks: Task[]
  stack: string[]
}

export interface Project {
  title: string
  company: string
  problem: string
  solution: string
  flow: string[]
  tech: string[]
  tags: string[]
}


export interface Expertise {
  icon: 'shield' | 'stream' | 'layers'
  title: string
  text: string
}

export interface Profile {
  name: string
  role: string
  summary: string
  location: string
  email: string
  phone: string
  linkedin: string
  github: string
}

export interface Ui {
  metaTitle: string
  metaDescription: string
  menu: string
  navLabel: string
  langLabel: string
  navProjects: string
  navCareer: string
  navSkills: string
  contactMe: string
  hello: string
  seeProjects: string
  flowAria: string
  flowErp: string
  flowApi: string
  expertiseAria: string
  projectsTitle: string
  projectsLead: string
  problem: string
  solution: string
  techDetail: string
  chainAria: string
  careerTitle: string
  levelAria: string
  modeEssential: string
  modeTech: string
  clientPrefix: string
  stackAria: string
  skillsTitle: string
  contactTitle: string
  contactLead: string
  formName: string
  formCompany: string
  formOptional: string
  formMessage: string
  formSend: string
  formNote: string
  formError: string
  mailSubject: string
  navContact: string
  navTop: string
  paletteTrigger: string
  paletteTitle: string
  palettePlaceholder: string
  paletteEmpty: string
  paletteGroupGo: string
  paletteGroupDo: string
  paletteHint: string
  actionLang: string
  actionModeTech: string
  actionModeEssential: string
  actionCopyEmail: string
  copied: string
  actionLinkedin: string
  actionGithub: string
}

export interface Content {
  ui: Ui
  profile: Profile
  skills: { group: string; items: string[] }[]
  expertise: Expertise[]
  projects: Project[]
  experiences: Experience[]
}
