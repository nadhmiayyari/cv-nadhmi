// Contenu ANGLAIS du site. Les coordonnées (e-mail, téléphone, LinkedIn, GitHub)
// viennent de fr.ts : modifiez-les une seule fois, là-bas.
import type { Content, Experience, Expertise, Profile, Project, Ui } from './types'
import { fr } from './fr'

const profile: Profile = {
  ...fr.profile,
  role: 'Senior Full Stack Java / Angular Developer',
  summary:
    'I work on authentication and security (OAuth2, OpenID Connect, SSO), event-driven architectures (Kafka, RabbitMQ) and the migration of legacy systems to modern architectures, from Spring Boot back ends to Angular and Vue interfaces.',
  location: 'Tunis, Tunisia',
}

const skills: Content['skills'] = [
  { group: 'Back end', items: ['Java 8 → 25', 'Spring Boot 2 / 3', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'GraphQL', 'REST / OpenAPI'] },
  { group: 'Front end', items: ['Angular 11 → 19', 'Vue 3', 'Nuxt 3', 'TypeScript', 'RxJS', 'PrimeNG', 'GWT', 'AngularJS'] },
  { group: 'Messaging and data', items: ['Kafka', 'RabbitMQ', 'CDC', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { group: 'Security and identity', items: ['OAuth2', 'OpenID Connect', 'SSO', 'Zitadel', 'AES-GCM', 'PCI-DSS / GDPR'] },
  { group: 'Quality and delivery', items: ['TDD', 'JUnit 5', 'Jest', 'Mutation testing', 'SonarQube', 'GitLab CI', 'DDD', 'Scrum'] },
]

const experiences: Experience[] = [
  {
    company: 'Oodrive',
    role: 'Full Stack Java / Angular Developer',
    period: '2026 – present',
    project: "Migration of the platform's identity provider",
    context:
      'French publisher of secure SaaS solutions (file sharing, e-signature, data rooms). Replacement of the in-house authentication server Heimdall with Zitadel (SSO, OAuth2 / OpenID Connect), using a Spring Boot authentication library embedded in every application, an OAuth2 gateway that handles tokens and sessions, and an identity provider administration service.',
    tasks: [
      {
        title: 'Terms of service acceptance at login, without Heimdall',
        why: 'Let applications migrate to Zitadel without losing a legal obligation of our customers: users must accept their terms before accessing anything.',
        tech: [
          'Handling of the gateway’s 401 "step required" response in the Spring Boot library (auto-configuration), with a redirect to `/legal-notices/`.',
          'Port of the Handlebars templates from Heimdall, using each customer’s visual theme with a default fallback.',
          'Theme loaded from a closed list of files; URL built from encoded segments and checked against the base URL.',
        ],
      },
      {
        title: 'Securing the OAuth2 callback of the step',
        why: 'Prevent a user from skipping the acceptance step or hijacking someone else’s session.',
        tech: [
          'CSRF protection and session regeneration before authentication (against session fixation).',
          'Step token stored in the session with expiry handling; the workspace in the URL is checked against the one of the step.',
          'SonarQube fixes: lower cognitive complexity, regular expressions removed.',
        ],
      },
      {
        title: 'Inactivity logout based on each customer’s session length',
        why: 'The logout warning always appeared after 29 minutes, whatever session length the customer had configured (90 min, 8 h…).',
        tech: [
          '`ng-oo-platform`: typed `sessionTimeoutMinutes` on the user account.',
          '`ng-oo-core`: `setInactivityDelay()` on the HTTP interceptor, recomputed RxJS countdown, 29-minute fallback, capped at 2³¹-1 ms (the `setTimeout` limit).',
          '`ng-oui-application-header`: service started after `ApplicationInitStatus.donePromise`, which fixed a bug where every translation showed as a raw key.',
          'ICU message `{count, unit}` announcing the real duration in hours or minutes.',
        ],
      },
      {
        title: 'Rate limiting administration for OAuth2 clients',
        why: 'Let the Support team adjust the API quota of a customer integration without involving developers.',
        tech: [
          'Angular screen connected to the `/api/rate-limit` API: upsert, lookup, disable, current usage.',
          'Reuse of the in-house components `ng-oui-table`, `oui-form-switch` and `oui-form-counter`.',
          'Server side: Spring filter on `/authorize`, `/token` and `/check_token`, fixed-window Redis counter per `client_id`, HTTP 429 response.',
        ],
      },
      {
        title: 'Hardening the address book WebSocket',
        why: 'Non-admin users got a 403 that was retried every 500 ms, forever.',
        tech: [
          'STOMP connection opened on the first `listenTopic` or `sendMessage` instead of at service injection.',
          'Exponential backoff (1, 2, 4, 8 s, capped at 30 s), stop after 5 failures, counter reset on every successful connection.',
        ],
      },
      {
        title: '"Contact or Partner" design for the address book',
        why: 'Stop administrators from creating an account, and using up a licence, by mistake.',
        tech: [
          'Design document: back end and API contracts first, user stories, estimates.',
          'Three mocked-up options and an Angular demo of the chosen one: `DropdownButtonComponent` menu, `canTransformToPartner()` rule, per-screen configurable action bar, translations in 10 languages.',
        ],
      },
      {
        title: 'Business fixes in the admin portal',
        why: 'Fix screens that hid options from some customers or showed them to unauthorised profiles.',
        tech: [
          'Route detected with `routeConfig.path` instead of the resolved URL, which contained the workspace name.',
          'Actions hidden by role (SALESREP); OAuth2 client ID and secret made read-only.',
        ],
      },
      {
        title: 'Front-end quality and tooling',
        why: 'Make the code easier to maintain and releases safer across about ten shared libraries.',
        tech: [
          'Refactoring from inheritance to composition: `refreshableList()`, `DestroyRef`, `takeUntilDestroyed()`, pure pipe `DaysSincePipe`. Internal talk on the topic.',
          'Upgrade to Angular 19.2.24, shared ESLint configuration (flat config), semver releases with Conventional Commits and commitlint on GitLab CI.',
          'Meet → Board rebranding across 6 repositories (portals, emails, design system, translations).',
        ],
      },
    ],
    stack: ['Java 25', 'Spring Boot', 'Spring Security', 'OAuth2 / OpenID Connect', 'Zitadel', 'Handlebars', 'Redis', 'PostgreSQL', 'Angular 19', 'RxJS', 'STOMP / WebSocket', 'Jest', 'GitLab CI', 'SonarQube'],
  },
  {
    company: 'Teamwill',
    client: 'Mobilize Financial Services',
    role: 'Senior Full Stack Developer',
    period: '',
    project: 'Integration of the internal IS with the MILES leasing platform',
    context:
      'Mobilize Financial Services finances and manages car leasing contracts. The project connects its information system to the MILES platform, with a decoupled front end that reads pre-built data.',
    tasks: [
      {
        title: 'Orchestration of financing and leasing flows',
        why: 'Move files and contracts reliably between the internal IS and MILES.',
        tech: [
          'Spring Boot 3 / Java 21 services calling the MILES APIs, DTO ↔ domain model mapping, error and timeout handling.',
          'REST APIs documented with OpenAPI.',
        ],
      },
      {
        title: 'Synchronisation pipeline to the front end',
        why: 'Fast screens that stay available even when MILES is slow: the front end never reads the operational database directly.',
        tech: [
          'Kafka consumers that transform business events and republish them on topics dedicated to the front end.',
          'Nuxt as a BFF: consumes those topics, updates a MongoDB read database and exposes server routes to the Vue 3 front end.',
        ],
      },
      {
        title: 'Protection of financial data (PCI-DSS, GDPR)',
        why: 'Encrypt and mask IBANs and third-party records wherever they are stored or transmitted.',
        tech: [
          'Shared AES-GCM 128-bit authenticated encryption library: the authentication tag detects any tampering.',
          '`Cipher` isolated per thread with `ThreadLocal`, since it is not thread-safe. Tokenisation of IBANs and third-party records.',
        ],
      },
      {
        title: 'Vue 3 screens',
        why: 'Let teams enter and follow up files through reliable forms.',
        tech: ['Composition API (`<script setup>`), TypeScript, calls to the Nuxt BFF, form validation, centralised error handling.'],
      },
      {
        title: 'Persistence and quality',
        why: 'Guarantee business data consistency and prevent regressions.',
        tech: [
          'Spring Data JPA / Hibernate on PostgreSQL (source of truth), MongoDB as the read database.',
          'JUnit 5 unit and integration tests, over 80% coverage, SonarQube, code reviews.',
        ],
      },
    ],
    stack: ['Java 21', 'Spring Boot 3', 'Kafka', 'JPA / Hibernate', 'PostgreSQL', 'MongoDB', 'Nuxt 3', 'Vue 3', 'TypeScript', 'OpenAPI', 'SonarQube', 'Maven'],
  },
  {
    company: 'Infor',
    role: 'Senior Full Stack Java / Angular Developer',
    period: 'February 2024 – December 2025',
    project: 'Infor M3 Cloud → Infor Supply Chain Planning integration POC',
    context:
      'Infor wanted to validate a new way to feed its production planning tool with data from the M3 ERP: consume the Kafka streams published by M3, then expose that data through a GraphQL API.',
    tasks: [
      {
        title: 'Analysis of M3 data',
        why: 'Know which ERP data the planner needs, and in what shape.',
        tech: ['Mapping of M3 objects (production, purchasing, inventory, orders) and correspondence rules with the planning model.'],
      },
      {
        title: 'Kafka stream consumption',
        why: 'Receive ERP data continuously without coupling the two products.',
        tech: ['Java 21 Kafka consumers: deserialisation, transformation and validation of messages (required data, consistent quantities and dates), handling of failed messages.'],
      },
      {
        title: 'GraphQL API',
        why: 'Let each screen fetch exactly the data it needs in a single request.',
        tech: ['GraphQL schema and resolvers exposing planning data, including relations between objects.'],
      },
      {
        title: 'Angular demo screens',
        why: 'Show product teams, end to end, data leaving M3 and arriving in the planning tool.',
        tech: ['Angular 18 screens to view and analyse planning data, connected to the GraphQL API.'],
      },
    ],
    stack: ['Java 21', 'Spring Boot', 'Kafka', 'GraphQL', 'Angular 18', 'TypeScript', 'Infor M3 Cloud', 'Infor SCP'],
  },
  {
    company: 'LittleBig Connection',
    role: 'Senior Full Stack Developer',
    period: '',
    project: 'Splitting a monolith into microservices',
    context:
      'SaaS platform that lets large companies manage all their external IT contractors. Migration from a Java 11 / Spring Boot 2 monolith to Java 17 / Spring Boot 3 microservices organised by business domain, with no service interruption.',
    tasks: [
      {
        title: 'Splitting the monolith',
        why: 'Let each team ship its domain independently, and scale the busiest parts.',
        tech: ['Java 17 / Spring Boot 3 microservices, DDD modelling (aggregates, bounded contexts, value objects).'],
      },
      {
        title: 'Running the old and new systems side by side',
        why: 'Migrate step by step, with no inconsistent data and no double entry.',
        tech: ['Change Data Capture (CDC) on the monolith’s MySQL database, propagated to the new microservices.'],
      },
      {
        title: 'Asynchronous messaging',
        why: 'A failing service must not block the others, and no processing may be lost.',
        tech: ['RabbitMQ with Spring AMQP (exchanges, queues, `@RabbitListener`), retries on failure.'],
      },
      {
        title: 'GWT and Angular front ends in parallel',
        why: 'Keep shipping features across the whole platform during the UI migration.',
        tech: ['Evolution of legacy GWT modules and new modules in Angular 11 / PrimeNG, optimisation of high-volume tables.'],
      },
      {
        title: 'Quality',
        why: 'Secure a migration where every regression affects major corporate customers.',
        tech: ['TDD, JUnit 5, integration and mutation tests, over 90% coverage, code reviews.'],
      },
    ],
    stack: ['Java 11 → 17', 'Spring Boot 2 → 3', 'DDD', 'Microservices', 'RabbitMQ', 'CDC', 'MySQL', 'MongoDB', 'GWT', 'Angular 11', 'PrimeNG', 'JUnit 5', 'GitLab'],
  },
  {
    company: 'Sofrecom (Orange group)',
    client: 'Orange France',
    role: 'Full Stack Developer',
    period: '',
    project: 'PPDR, fixed network rollout monitoring',
    context:
      'Platform used by Orange operations teams and managers to track the progress of fixed network rollout sites and steer them.',
    tasks: [
      {
        title: 'Monitoring screens and management KPIs',
        why: 'Spot delays and blockers quickly, and decide where to focus resources.',
        tech: ['AngularJS 1.3: controllers, services, reusable directives, REST calls, filters and tables of rollout data.'],
      },
      {
        title: 'Back-end services',
        why: 'Centralise rollout data and business rules.',
        tech: ['Spring Boot / Java 8 REST APIs, business rules (progress statuses, KPI calculation).'],
      },
      {
        title: 'Quality and production',
        why: 'Keep the application stable for teams who use it every day.',
        tech: ['JUnit 5 tests, code reviews, production incident analysis and lasting fixes.'],
      },
    ],
    stack: ['Java 8', 'Spring 5', 'Spring Boot', 'AngularJS 1.3', 'JUnit 5', 'Maven', 'Git'],
  },
]

const ui: Ui = {
  metaTitle: 'Nadhmi Ayari · Full Stack Java / Angular Developer',
  metaDescription:
    'Portfolio of Nadhmi Ayari, senior full stack Java / Angular developer: OAuth2 / OpenID Connect authentication, Kafka event-driven architectures, legacy system migration.',
  menu: 'Menu',
  navLabel: 'Main navigation',
  langLabel: 'Language',
  navProjects: 'Projects',
  navCareer: 'Experience',
  navSkills: 'Skills',
  contactMe: 'Contact me',
  hello: "Hi, I'm",
  seeProjects: 'See my projects',
  flowAria: 'Diagram of a data flow: ERP, Kafka, Spring Boot, API, then Angular and Vue screens',
  flowErp: 'ERP / IS',
  flowApi: 'REST / GraphQL API',
  expertiseAria: 'Areas of expertise',
  projectsTitle: 'Featured projects',
  projectsLead: 'Real problems from my assignments, and how I solved them.',
  problem: 'The problem',
  solution: 'My solution',
  techDetail: 'Technical details',
  chainAria: 'Flow diagram',
  careerTitle: 'Experience',
  levelAria: 'Level of detail',
  modeEssential: 'Overview',
  modeTech: 'Technical details',
  clientPrefix: 'for',
  stackAria: 'Tech stack',
  skillsTitle: 'Skills',
  contactTitle: "Let's work together",
  contactLead: 'A position, an assignment or a technical question: write to me, I reply quickly.',
  formName: 'Name',
  formCompany: 'Company',
  formOptional: '(optional)',
  formMessage: 'Message',
  formSend: 'Write the email',
  formNote: 'The message opens in your email app, ready to send.',
  formError: 'Enter your name and your message to write the email.',
  mailSubject: 'Contact from your portfolio',
  navContact: 'Contact',
  navTop: 'Back to top',
  paletteTrigger: 'Go to…',
  paletteTitle: 'Command palette',
  palettePlaceholder: 'A section, an action…',
  paletteEmpty: 'No results',
  paletteGroupGo: 'Go to',
  paletteGroupDo: 'Actions',
  paletteHint: '↑ ↓ to choose · Enter to open · Esc to close',
  actionLang: 'Passer en français',
  actionModeTech: 'Experience: show technical details',
  actionModeEssential: 'Experience: show the overview',
  actionCopyEmail: 'Copy my email address',
  copied: 'Address copied',
  actionLinkedin: 'Open my LinkedIn profile',
  actionGithub: 'Open my GitHub',
}

const expertise: Expertise[] = [
  {
    icon: 'shield',
    title: 'Identity and security',
    text: 'OAuth2 / OpenID Connect authentication, SSO, identity provider migration, session security and encryption of sensitive data.',
  },
  {
    icon: 'stream',
    title: 'Event-driven architectures',
    text: 'Kafka and RabbitMQ flows between systems, read-database synchronisation, integration with ERPs and third-party platforms.',
  },
  {
    icon: 'layers',
    title: 'Modernisation',
    text: 'Splitting monoliths into microservices, running old and new side by side, migrating legacy front ends to Angular and Vue.',
  },
]

const projects: Project[] = [
  {
    title: 'Terms acceptance in the OAuth2 flow',
    company: 'Oodrive',
    problem: 'During the migration to Zitadel, the step where users accept their company’s terms only existed in the old identity server.',
    solution: 'Step moved into the shared authentication library: login pauses, the terms are shown in the customer’s colours, then login resumes.',
    flow: ['User', 'OAuth2 gateway', '401 "step"', 'Terms page', 'Application'],
    tech: [
      'Redirect on the 401 "step required" response, Handlebars templates themed per customer.',
      'CSRF protection, session regeneration, step token with expiry.',
    ],
    tags: ['Spring Boot', 'OAuth2', 'Spring Security', 'Handlebars'],
  },
  {
    title: 'Event-driven sync to the front end',
    company: 'Mobilize Financial Services',
    problem: 'Screens had to stay fast and available even when the MILES leasing platform was slow.',
    solution: 'The front end no longer reads the operational database: changes flow through Kafka into a MongoDB read database served by a Nuxt BFF.',
    flow: ['PostgreSQL', 'Kafka', 'Consumers', 'Nuxt BFF', 'MongoDB', 'Vue 3'],
    tech: [
      'Kafka consumers transform events and republish them on topics dedicated to the front end.',
      'Nuxt consumes those topics, feeds MongoDB and exposes server routes to the front end.',
    ],
    tags: ['Kafka', 'Spring Boot 3', 'Nuxt 3', 'MongoDB', 'Vue 3'],
  },
  {
    title: 'Encryption of financial data',
    company: 'Mobilize Financial Services',
    problem: 'IBANs and third-party records had to be protected wherever they are stored or exchanged (PCI-DSS, GDPR).',
    solution: 'Shared authenticated encryption and tokenisation library, reused by every service.',
    flow: ['IBAN', 'AES-GCM 128', 'Token', 'Storage'],
    tech: [
      'AES-GCM: the authentication tag detects any tampering with encrypted data.',
      '`Cipher` isolated per thread with `ThreadLocal`, since it is not thread-safe.',
    ],
    tags: ['Java 21', 'AES-GCM', 'PCI-DSS', 'GDPR'],
  },
  {
    title: 'Kafka + GraphQL POC for planning',
    company: 'Infor',
    problem: 'Validate a new way to feed the production planning tool with data from the M3 ERP.',
    solution: 'Consumption of M3 Kafka streams, data validation, then exposure through a GraphQL API and Angular demo screens.',
    flow: ['M3 ERP', 'Kafka', 'Java consumer', 'GraphQL', 'Angular'],
    tech: [
      'Deserialisation, transformation and validation of messages, handling of failed messages.',
      'GraphQL schema: each screen fetches exactly what it needs in one request.',
    ],
    tags: ['Java 21', 'Kafka', 'GraphQL', 'Angular 18'],
  },
  {
    title: 'Logout based on the customer’s session',
    company: 'Oodrive',
    problem: 'The logout warning always appeared after 29 minutes, even for a customer set to 8 hours.',
    solution: 'The warning now follows each customer’s session length, across the 3 Angular libraries shared by every application.',
    flow: ['/me API', 'Session length', 'HTTP interceptor', 'Warning'],
    tech: [
      '`setInactivityDelay()` with a recomputed RxJS countdown.',
      'Started after `ApplicationInitStatus`: fixes translations shown as raw keys.',
    ],
    tags: ['Angular 19', 'RxJS', 'ICU i18n'],
  },
  {
    title: 'Rate limiting for OAuth2 clients',
    company: 'Oodrive',
    problem: 'Support needed to throttle or unblock an over-chatty customer integration without a developer.',
    solution: 'Admin screen for API quotas per OAuth2 client, connected to the server’s rate limiting engine.',
    flow: ['OAuth2 client', 'Spring filter', 'Redis counter', 'HTTP 429'],
    tech: [
      'Fixed-window Redis counter per `client_id` on `/authorize`, `/token` and `/check_token`.',
      'Angular screen: configuration, activation, current usage.',
    ],
    tags: ['Angular 19', 'Redis', 'OAuth2'],
  },
]

export const en: Content = { ui, profile, skills, expertise, projects, experiences }
