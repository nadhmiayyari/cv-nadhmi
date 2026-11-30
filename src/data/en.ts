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
    period: 'June 2026 – present',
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
        title: 'Hardening the address book WebSocket',
        why: 'Non-admin users got a 403 that was retried every 500 ms, forever.',
        tech: [
          'STOMP connection opened on the first `listenTopic` or `sendMessage` instead of at service injection.',
          'Exponential backoff (1, 2, 4, 8 s, capped at 30 s), stop after 5 failures, counter reset on every successful connection.',
        ],
      },
      {
        title: 'Oodrive Meet → Board product rebranding',
        why: 'Oodrive Meet became Board: the name, logo and colour had to change everywhere at once, with no inconsistency between applications.',
        tech: [
          '`oui-resources` (design system): new Board product colour added to the style variables.',
          '`ng-asgard-admin-common` (shared Angular library): Meet colour aligned with the Board brand colour, released as version 27.24.0.',
          '`asgard-home-frontend` (user portal): new Board logo and colour, "Board" casing fixed in the translation file.',
          '`asgard-admin-frontend` (admin portal): Meet references replaced with Board, e-signature translations updated.',
          '`asgard-admin-emails` (transactional email templates): new Board logo and image height fixed in emails.',
          '`asgard-home` (portal back end): embedded front-end version bumped to ship the rebranding.',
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
        title: 'Spike: bulk conversion of contacts into users',
        why: 'After converting several contacts into users, no success message appeared and the list did not refresh: administrators could not tell whether it had worked.',
        tech: [
          'Scenario reproduced on 50 contacts (licences, storage, "Contact to User" option).',
          'Analysis of the asynchronous processing and a technical report with fix options (completion notification, list refresh).',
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
        title: 'Shipping the libraries into the applications',
        why: 'Deliver changes from the shared libraries into the applications without breaking production versions.',
        tech: [
          'Coordinated version bump of `ng-oui-application-header`, `ng-oo-core`, `ng-oo-platform` and `ng-asgard-admin-common` in the user portal.',
          'Snapshot branches, release tags and changelogs generated from Conventional Commits.',
        ],
      },
      {
        title: 'Front-end quality and tooling',
        why: 'Make the code easier to maintain and releases safer across about ten shared libraries.',
        tech: [
          'Refactoring from inheritance to composition: `refreshableList()`, `DestroyRef`, `takeUntilDestroyed()`, pure pipe `DaysSincePipe`. Internal talk on the topic.',
          'Upgrade to Angular 19.2.24, shared ESLint configuration (flat config), semver releases with Conventional Commits and commitlint on GitLab CI.',
        ],
      },
    ],
    stack: ['Java 25', 'Spring Boot', 'Spring Security', 'OAuth2 / OpenID Connect', 'Zitadel', 'Handlebars', 'PostgreSQL', 'Angular 19', 'RxJS', 'STOMP / WebSocket', 'Jest', 'GitLab CI', 'SonarQube'],
  },
  {
    company: 'Teamwill',
    client: 'Mobilize Financial Services',
    role: 'Senior Full Stack Developer',
    period: 'April 2025 – May 2026',
    project: 'Integration of the internal IS with the MILES leasing platform',
    context:
      'Mobilize Financial Services finances and manages car leasing contracts. The project connects its information system to the MILES platform, with a decoupled front end that reads pre-built data.',
    tasks: [
      {
        title: 'Orchestration of financing and leasing flows',
        why: 'Move files and contracts reliably between the internal IS and MILES.',
        tech: [
          'Spring Boot 3 / Java 21 services calling the MILES APIs, DTO ↔ domain model mapping, error and timeout handling.',
          'Secured (OAuth2) REST APIs documented with OpenAPI.',
        ],
      },
      {
        title: 'Batch processing',
        why: 'Process files and scheduled exchanges with MILES in bulk, outside peak hours.',
        tech: ['Spring Batch jobs (chunked read, process, write), restart on failure and execution monitoring.'],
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
          'Tokenisation of IBANs and third-party records.',
        ],
      },
      {
        title: 'Technical proposals and POCs (not requested by the client)',
        why: 'Improve the reliability and performance of the encryption library and of event publishing, on my own initiative.',
        tech: [
          'POC: `Cipher` isolated per thread with `ThreadLocal`, since it is not thread-safe, to avoid recreating it for every encryption.',
          'POC: actions run after commit, a pattern already used at LittleBig Connection: `ThreadLocal.withInitial(ArrayList::new)` filled during the transaction, drained in a Hibernate interceptor’s `afterTransactionCompletion()`.',
          'Always `remove()` to avoid memory leaks on reused pool threads.',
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
      {
        title: 'Production follow-up',
        why: 'Keep financing flows reliable once in production.',
        tech: ['Defect analysis, production support (MCO), technical proposals, Scrum ceremonies with business teams and MILES experts.'],
      },
    ],
    stack: ['Java 21', 'Spring Boot 3', 'Spring Batch', 'Kafka', 'JPA / Hibernate', 'PostgreSQL', 'MongoDB', 'Nuxt 3', 'Vue 3', 'TypeScript', 'OpenAPI', 'SonarQube', 'Maven'],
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
    period: 'March 2022 – January 2024',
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
        title: 'REST APIs and integrations',
        why: 'Connect the platform to the tools of large corporate customers (purchasing, invoicing).',
        tech: ['Design and development of Spring Boot REST APIs and business services used by the front end and by customer systems.'],
      },
      {
        title: 'GWT and Angular front ends in parallel',
        why: 'Keep shipping features across the whole platform during the UI migration.',
        tech: ['Evolution of legacy GWT modules and new modules in Angular 11 / PrimeNG, optimisation of high-volume tables.'],
      },
      {
        title: 'Front end: proposals table',
        why: 'Let buyers quickly find one application among hundreds of contractor proposals.',
        tech: [
          'Global search bar on the proposals table.',
          'Filters on the status and availability columns, filter reset, sorting on creation and modification dates and on the profile column.',
          'Candidate name hidden on the page until the business rules allow it.',
        ],
      },
      {
        title: 'Front end: new proposal details modal',
        why: 'Bring together on one screen everything needed to compare, negotiate and select a contractor.',
        tech: [
          'Integration of the new details modal, project summary section.',
          'Proposals comparison table and Negotiation tab (submitted price, supplier’s initial price, accepting an offer).',
          'Actions from the modal: schedule an interview, validate the selection, show the form when clicking “Select”, mark a proposal as spam.',
          'Advice popin shown only on the first visit, Pendo script for usage tracking.',
        ],
      },
      {
        title: 'Actions run after commit',
        why: 'Send e-mails and trigger indexing only once the transaction is actually committed.',
        tech: [
          'Actions and indexing requests stored per thread with `ThreadLocal.withInitial()`, run in a Hibernate interceptor’s `afterTransactionCompletion()`.',
          'Cleanup with `remove()` after each transaction to avoid memory leaks on reused threads.',
        ],
      },
      {
        title: 'Git flow and delivery',
        why: 'Ship every version without mixing work in progress and urgent fixes.',
        tech: [
          'One branch per Jira ticket, prefixed by type: `feature/LBC-xxxxx`, `bug/`, `defect/`, `hotfix/`, `poc/`, commits prefixed `[LBC-xxxxx]`.',
          'GitLab merge requests into a `release/x.y.z` branch (or a feature release such as `release/proposal-details`), then the release is merged into `master` and the version moves to the next `-SNAPSHOT`.',
          'GitLab CI pipeline: Maven build, unit and integration tests, SonarQube, Trivy scan, Docker image, Liquibase migrations; translations synced with Phrase.',
        ],
      },
      {
        title: 'Quality',
        why: 'Secure a migration where every regression affects major corporate customers.',
        tech: ['TDD, JUnit 5, integration and mutation tests, over 90% coverage, code reviews.'],
      },
      {
        title: 'Production incidents and performance',
        why: 'Keep a platform used every day by large companies available.',
        tech: ['Analysis of complex incidents and their root cause, query and processing optimisation, securing critical business processes.'],
      },
      {
        title: 'Supporting the team',
        why: 'Bring newcomers up to speed on an architecture in the middle of a migration.',
        tech: ['Technical onboarding, knowledge sharing on the architecture, development support, code reviews, SOLID and Clean Code practices.'],
      },
    ],
    stack: ['Java 11 → 17', 'Spring Boot 2 → 3', 'DDD', 'Microservices', 'RabbitMQ', 'CDC', 'MySQL', 'MongoDB', 'GWT', 'Angular 11', 'PrimeNG', 'JUnit 5', 'GitLab', 'GitLab CI', 'Git flow'],
  },
  {
    company: 'Sofrecom (Orange group)',
    client: 'Orange France',
    role: 'Full Stack Developer',
    period: 'December 2019 – February 2022',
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
      'Tokenisation of IBANs and third-party records, in a library reused by every service.',
      'POC proposed without a client request: `Cipher` isolated per thread with `ThreadLocal`, since it is not thread-safe.',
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
    title: 'Meet → Board rebranding across 6 repositories',
    company: 'Oodrive',
    problem: 'Oodrive Meet was renamed: logo, colour and wording had to switch together across the portals, emails and design system.',
    solution: 'Change rolled out in dependency order: design system and shared library first, then the portals, emails and translations.',
    flow: ['Design system', 'Shared library', 'Portals', 'Emails', 'Translations'],
    tech: [
      'Brand colour added in `oui-resources`, aligned in `ng-asgard-admin-common` 27.24.0, then bumped in the portals.',
      'Logos and Meet → Board references in `asgard-home-frontend`, `asgard-admin-frontend` and the `asgard-admin-emails` templates.',
      'Translation files updated, "Board" casing fixed, `asgard-home` back end shipped with the new front end.',
    ],
    tags: ['Angular', 'Design system', 'i18n', 'Emails'],
  },
  {
    title: 'Splitting a monolith into microservices',
    company: 'LittleBig Connection',
    problem: 'A Java 11 monolith that had become hard to evolve, used every day by large companies: rewriting it all at once was not an option.',
    solution: 'Business domains extracted step by step into microservices, with data synced through CDC and asynchronous messaging over RabbitMQ, while the old system kept running.',
    flow: ['Monolith', 'CDC', 'Microservices', 'RabbitMQ', 'GWT + Angular'],
    tech: [
      'Java 17 / Spring Boot 3 microservices modelled with DDD (aggregates, bounded contexts).',
      'Change capture from the monolith\u2019s MySQL database to the new services, `@RabbitListener` with retries.',
      'TDD and mutation testing: over 90% coverage.',
      'Git flow: `feature/`, `bug/`, `hotfix/` branches per Jira ticket, merge requests into `release/x.y.z` then `master`.',
    ],
    tags: ['Java 17', 'Spring Boot 3', 'DDD', 'RabbitMQ', 'CDC', 'Git flow'],
  },
  {
    title: 'Proposals module: table and details modal',
    company: 'LittleBig Connection',
    problem: 'Buyers had to compare, negotiate and select contractors among hundreds of proposals, across several screens.',
    solution: 'A proposals table with search and filters, and a single details modal to compare, negotiate and decide.',
    flow: ['Table', 'Search + filters', 'Details modal', 'Negotiation', 'Selection'],
    tech: [
      'Global search, status and availability filters, sorting on dates and profile.',
      'Modal: project summary, comparison table, Negotiation tab, interview, validation, spam.',
    ],
    tags: ['Angular', 'PrimeNG', 'GWT', 'Spring Boot'],
  },
  {
    title: 'Actions run after commit (ThreadLocal)',
    company: 'LittleBig Connection · Teamwill',
    problem: 'An e-mail or an event could be sent for a transaction that was eventually rolled back: the system announced something that did not exist in the database.',
    solution: 'Actions are queued per thread during the transaction and run only after the commit. Pattern used at LittleBig, then proposed at Teamwill (MFS) as a POC, without a client request.',
    flow: ['Request', 'Transaction', 'ThreadLocal', 'Commit', 'E-mail / Kafka'],
    tech: [
      '`ThreadLocal.withInitial(ArrayList::new)` filled during the transaction, drained in a Hibernate interceptor’s `afterTransactionCompletion()`.',
      'Always `remove()` to avoid memory leaks on reused pool threads.',
    ],
    tags: ['Java', 'Hibernate', 'ThreadLocal', 'Kafka'],
  },
]

export const en: Content = { ui, profile, skills, expertise, projects, experiences }
