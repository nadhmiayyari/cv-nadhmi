import type { Content, Experience, Expertise, Profile, Project, Ui } from './types'

// Contenu FRANÇAIS du site. La version anglaise est dans en.ts : gardez les deux à jour.
// Dans les textes, entourez un nom de code de `backticks` pour l'afficher en police code.

const profile: Profile = {
  name: 'Nadhmi Ayari',
  role: 'Développeur Full Stack Java / Angular Senior',
  summary:
    "J'interviens sur l'authentification et la sécurité (OAuth2, OpenID Connect, SSO), les architectures événementielles (Kafka, RabbitMQ) et la migration de systèmes historiques vers des architectures modernes, du back-end Spring Boot jusqu'aux interfaces Angular et Vue.",
  location: 'Tunis, Tunisie',
  // À compléter : laissez une valeur vide ('') pour masquer une ligne.
  email: 'votre.email@exemple.com',
  phone: '',
  linkedin: 'https://www.linkedin.com/in/votre-profil',
  github: '',
}

const skills: Content['skills'] = [
  { group: 'Back-end', items: ['Java 8 → 25', 'Spring Boot 2 / 3', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'GraphQL', 'REST / OpenAPI'] },
  { group: 'Front-end', items: ['Angular 11 → 19', 'Vue 3', 'Nuxt 3', 'TypeScript', 'RxJS', 'PrimeNG', 'GWT', 'AngularJS'] },
  { group: 'Messagerie et données', items: ['Kafka', 'RabbitMQ', 'CDC', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { group: 'Sécurité et identité', items: ['OAuth2', 'OpenID Connect', 'SSO', 'Zitadel', 'AES-GCM', 'PCI-DSS / RGPD'] },
  { group: 'Qualité et livraison', items: ['TDD', 'JUnit 5', 'Jest', 'Tests de mutation', 'SonarQube', 'GitLab CI', 'DDD', 'Scrum'] },
]

const experiences: Experience[] = [
  {
    company: 'Oodrive',
    role: 'Développeur Full Stack Java / Angular',
    period: "2026 – aujourd'hui",
    project: "Migration du fournisseur d'identité de la plateforme",
    context:
      "Éditeur français de solutions SaaS sécurisées (partage de fichiers, signature électronique, data rooms). Remplacement du serveur d'authentification interne Heimdall par Zitadel (SSO, OAuth2 / OpenID Connect), avec une bibliothèque d'authentification Spring Boot intégrée aux applications, une gateway OAuth2 qui gère les jetons et les sessions, et un service d'administration des fournisseurs d'identité.",
    tasks: [
      {
        title: 'Acceptation des CGU à la connexion sans Heimdall',
        why: "Permettre aux applications de migrer vers Zitadel sans perdre une obligation légale des clients : faire accepter leurs conditions avant tout accès.",
        tech: [
          'Gestion dans la bibliothèque Spring Boot (autoconfiguration) de la réponse 401 « step required » de la gateway, avec redirection vers `/legal-notices/`.',
          'Portage des templates Handlebars depuis Heimdall, avec le thème graphique du client et un thème par défaut.',
          'Thème chargé depuis une liste fermée de fichiers, URL construite par segments encodés et vérifiée sous l’URL de base.',
        ],
      },
      {
        title: 'Sécurisation du callback OAuth2 de l’étape',
        why: "Empêcher qu'un utilisateur contourne l'étape d'acceptation ou détourne la session d'un autre.",
        tech: [
          'Protection CSRF et régénération de la session avant l’authentification (contre la fixation de session).',
          'Jeton d’étape stocké en session, gestion de son expiration, contrôle de l’espace de travail de l’URL par rapport à celui de l’étape.',
          'Corrections SonarQube : complexité cognitive réduite, expressions régulières supprimées.',
        ],
      },
      {
        title: 'Déconnexion pour inactivité selon la durée de session du client',
        why: "L'avertissement de déconnexion arrivait toujours après 29 minutes, quelle que soit la durée choisie par le client (90 min, 8 h…).",
        tech: [
          '`ng-oo-platform` : `sessionTimeoutMinutes` typé sur le compte utilisateur.',
          '`ng-oo-core` : `setInactivityDelay()` sur l’intercepteur HTTP, compte à rebours RxJS recalculé, repli à 29 min, plafond à 2³¹-1 ms (limite de `setTimeout`).',
          '`ng-oui-application-header` : service démarré après `ApplicationInitStatus.donePromise`, ce qui corrige un bug où toutes les traductions s’affichaient en clés brutes.',
          'Message ICU `{count, unit}` qui annonce la durée réelle en heures ou en minutes.',
        ],
      },
      {
        title: 'Administration du rate limiting des clients OAuth2',
        why: "Permettre au Support d'ajuster le quota d'appels d'une intégration cliente sans passer par les développeurs.",
        tech: [
          'Écran Angular branché sur l’API `/api/rate-limit` : enregistrement en upsert, consultation, désactivation, consommation en cours.',
          'Réutilisation des composants internes `ng-oui-table`, `oui-form-switch` et `oui-form-counter`.',
          'Côté serveur : filtre Spring sur `/authorize`, `/token` et `/check_token`, compteur Redis à fenêtre fixe par `client_id`, réponse HTTP 429.',
        ],
      },
      {
        title: 'Fiabilisation du WebSocket du carnet d’adresses',
        why: 'Les utilisateurs non-administrateurs recevaient un refus (403) relancé toutes les 500 ms, sans fin.',
        tech: [
          'Connexion STOMP ouverte au premier `listenTopic` ou `sendMessage`, et non plus à l’injection du service.',
          'Backoff exponentiel (1, 2, 4, 8 s, plafonné à 30 s), arrêt après 5 échecs, compteur remis à zéro à chaque connexion réussie.',
        ],
      },
      {
        title: 'Conception « Contact ou Partenaire » du carnet d’adresses',
        why: "Éviter qu'un administrateur crée un compte, et consomme une licence, sans le vouloir.",
        tech: [
          'Document de conception : lot backend et contrats d’API en premier, user stories, chiffrage.',
          'Trois options maquettées, démonstrateur Angular de l’option retenue : menu `DropdownButtonComponent`, règle `canTransformToPartner()`, barre d’actions configurable par écran, traductions en 10 langues.',
        ],
      },
      {
        title: 'Correctifs métier du portail d’administration',
        why: 'Corriger des écrans qui masquaient des options à certains clients ou en montraient à des profils non autorisés.',
        tech: [
          'Détection de la route par `routeConfig.path` au lieu de l’URL résolue, qui contenait le nom de l’espace de travail.',
          'Masquage des actions selon le rôle (SALESREP), Client ID et secret OAuth2 en lecture seule.',
        ],
      },
      {
        title: 'Qualité et outillage front-end',
        why: 'Rendre le code plus simple à maintenir et les livraisons plus sûres sur une dizaine de bibliothèques partagées.',
        tech: [
          'Refactoring de l’héritage vers la composition : `refreshableList()`, `DestroyRef`, `takeUntilDestroyed()`, pipe pur `DaysSincePipe`. Présentation interne sur le sujet.',
          'Montée de version Angular 19.2.24, configuration ESLint partagée (flat config), releases en semver avec Conventional Commits et commitlint sur GitLab CI.',
          'Rebranding Meet → Board sur 6 dépôts (portails, e-mails, design system, traductions).',
        ],
      },
    ],
    stack: ['Java 25', 'Spring Boot', 'Spring Security', 'OAuth2 / OpenID Connect', 'Zitadel', 'Handlebars', 'Redis', 'PostgreSQL', 'Angular 19', 'RxJS', 'STOMP / WebSocket', 'Jest', 'GitLab CI', 'SonarQube'],
  },
  {
    company: 'Teamwill',
    client: 'Mobilize Financial Services',
    role: 'Développeur Full Stack Senior',
    period: '',
    project: 'Intégration du SI interne avec la plateforme de leasing MILES',
    context:
      "Mobilize Financial Services finance et gère des contrats de leasing automobile. Le projet relie son système d'information à la plateforme MILES, avec un front découplé qui lit des données préparées à l'avance.",
    tasks: [
      {
        title: 'Orchestration des flux de financement et de leasing',
        why: 'Faire circuler les dossiers et les contrats entre le SI interne et MILES de façon fiable.',
        tech: [
          'Services Spring Boot 3 / Java 21 qui appellent les APIs MILES, mapping DTO ↔ modèle métier, gestion des erreurs et des timeouts.',
          'APIs REST documentées avec OpenAPI.',
        ],
      },
      {
        title: 'Pipeline de synchronisation vers le front',
        why: 'Des écrans rapides et disponibles même quand MILES est lent : le front ne lit jamais directement la base de gestion.',
        tech: [
          'Consommateurs Kafka qui transforment les événements métier et les republient sur des topics dédiés au front.',
          'Nuxt en BFF : consommation de ces topics, mise à jour d’une base de lecture MongoDB et exposition de routes serveur au front Vue 3.',
        ],
      },
      {
        title: 'Protection des données financières (PCI-DSS, RGPD)',
        why: 'Chiffrer et masquer les IBAN et les fiches tiers partout où ils sont stockés ou transmis.',
        tech: [
          'Librairie partagée de chiffrement authentifié AES-GCM 128 bits : le tag d’authentification détecte toute altération.',
          '`Cipher` isolé par thread via `ThreadLocal`, car il n’est pas thread-safe. Tokenisation des IBAN et des fiches tiers.',
        ],
      },
      {
        title: 'Écrans Vue 3',
        why: 'Permettre aux équipes de saisir et suivre les dossiers avec des formulaires fiables.',
        tech: [
          'Composition API (`<script setup>`), TypeScript, appels au BFF Nuxt, validation des formulaires, gestion centralisée des erreurs.',
        ],
      },
      {
        title: 'Persistance et qualité',
        why: 'Garantir la cohérence des données métier et la non-régression.',
        tech: [
          'Spring Data JPA / Hibernate sur PostgreSQL (source de vérité), MongoDB comme base de lecture.',
          'Tests unitaires et d’intégration JUnit 5, plus de 80 % de couverture, SonarQube, revues de code.',
        ],
      },
    ],
    stack: ['Java 21', 'Spring Boot 3', 'Kafka', 'JPA / Hibernate', 'PostgreSQL', 'MongoDB', 'Nuxt 3', 'Vue 3', 'TypeScript', 'OpenAPI', 'SonarQube', 'Maven'],
  },
  {
    company: 'Infor',
    role: 'Développeur Full Stack Java / Angular Senior',
    period: 'Février 2024 – décembre 2025',
    project: 'POC d’intégration Infor M3 Cloud → Infor Supply Chain Planning',
    context:
      "Infor voulait valider une nouvelle façon d'alimenter son outil de planification de production avec les données de l'ERP M3 : consommer les flux Kafka publiés par M3, puis exposer ces données via une API GraphQL.",
    tasks: [
      {
        title: 'Analyse des données M3',
        why: 'Savoir quelles données de l’ERP le planificateur doit recevoir, et sous quelle forme.',
        tech: ['Cartographie des objets M3 (production, achats, stocks, commandes) et règles de correspondance avec le modèle de planification.'],
      },
      {
        title: 'Consommation des flux Kafka',
        why: 'Recevoir les données de l’ERP en continu, sans coupler les deux produits.',
        tech: ['Consommateurs Kafka en Java 21 : désérialisation, transformation et validation des messages (données obligatoires, cohérence des quantités et des dates), traitement des messages en erreur.'],
      },
      {
        title: 'API GraphQL',
        why: 'Que chaque écran récupère en une requête exactement les données dont il a besoin.',
        tech: ['Schéma GraphQL et resolvers exposant les données de planification, avec résolution des relations entre objets.'],
      },
      {
        title: 'Écrans de démonstration Angular',
        why: 'Montrer de bout en bout, aux équipes produit, des données parties de M3 et arrivées dans la planification.',
        tech: ['Écrans Angular 18 de visualisation et d’analyse des données de planification, branchés sur l’API GraphQL.'],
      },
    ],
    stack: ['Java 21', 'Spring Boot', 'Kafka', 'GraphQL', 'Angular 18', 'TypeScript', 'Infor M3 Cloud', 'Infor SCP'],
  },
  {
    company: 'LittleBig Connection',
    role: 'Développeur Full Stack Senior',
    period: '',
    project: 'Découpage d’un monolithe en microservices',
    context:
      'Plateforme SaaS qui permet aux grands groupes de piloter tous leurs prestataires IT externes. Migration d’un monolithe Java 11 / Spring Boot 2 vers des microservices Java 17 / Spring Boot 3 organisés par domaine métier, sans interruption de service.',
    tasks: [
      {
        title: 'Découpage du monolithe',
        why: 'Que chaque équipe livre son domaine sans dépendre des autres, et faire monter en charge les parties les plus sollicitées.',
        tech: ['Microservices Java 17 / Spring Boot 3, modélisation DDD (agrégats, contextes délimités, objets valeur).'],
      },
      {
        title: 'Cohabitation de l’ancien et du nouveau système',
        why: 'Migrer progressivement, sans incohérence de données ni double saisie.',
        tech: ['Capture des changements (CDC) de la base MySQL du monolithe, propagés vers les nouveaux microservices.'],
      },
      {
        title: 'Messagerie asynchrone',
        why: 'Qu’une panne d’un service ne bloque pas les autres et qu’aucun traitement ne soit perdu.',
        tech: ['RabbitMQ avec Spring AMQP (exchanges, queues, `@RabbitListener`), relances en cas d’échec.'],
      },
      {
        title: 'Front GWT et Angular en parallèle',
        why: 'Continuer à livrer des fonctionnalités sur toute la plateforme pendant la migration de l’interface.',
        tech: ['Évolution des modules historiques en GWT et nouveaux modules en Angular 11 / PrimeNG, optimisation des tableaux à fort volume.'],
      },
      {
        title: 'Qualité',
        why: 'Sécuriser une migration où chaque régression touche des clients grands comptes.',
        tech: ['TDD, JUnit 5, tests d’intégration et de mutation, plus de 90 % de couverture, revues de code.'],
      },
    ],
    stack: ['Java 11 → 17', 'Spring Boot 2 → 3', 'DDD', 'Microservices', 'RabbitMQ', 'CDC', 'MySQL', 'MongoDB', 'GWT', 'Angular 11', 'PrimeNG', 'JUnit 5', 'GitLab'],
  },
  {
    company: 'Sofrecom (groupe Orange)',
    client: 'Orange France',
    role: 'Développeur Full Stack',
    period: '',
    project: 'PPDR, suivi du déploiement du réseau fixe',
    context:
      'Plateforme qui permet aux équipes opérationnelles et aux managers d’Orange de suivre l’avancement des chantiers de déploiement du réseau fixe et de les piloter.',
    tasks: [
      {
        title: 'Écrans de suivi et indicateurs de pilotage',
        why: 'Repérer rapidement les retards et les blocages, et décider où concentrer les moyens.',
        tech: ['AngularJS 1.3 : contrôleurs, services, directives réutilisables, appels REST, filtres et tableaux de données de déploiement.'],
      },
      {
        title: 'Services backend',
        why: 'Centraliser les données de déploiement et les règles métier.',
        tech: ['APIs REST Spring Boot / Java 8, règles métier (statuts d’avancement, calcul des indicateurs).'],
      },
      {
        title: 'Qualité et production',
        why: 'Garder l’application stable pour des équipes qui s’en servent au quotidien.',
        tech: ['Tests JUnit 5, revues de code, analyse des incidents de production et correctifs durables.'],
      },
    ],
    stack: ['Java 8', 'Spring 5', 'Spring Boot', 'AngularJS 1.3', 'JUnit 5', 'Maven', 'Git'],
  },
]


const ui: Ui = {
  metaTitle: 'Nadhmi Ayari · Développeur Full Stack Java / Angular',
  metaDescription: "Portfolio de Nadhmi Ayari, développeur full stack Java / Angular senior : authentification OAuth2 / OpenID Connect, architectures événementielles Kafka, migration de systèmes historiques.",
  menu: 'Menu',
  navLabel: 'Navigation principale',
  langLabel: 'Langue',
  navProjects: 'Projets',
  navCareer: 'Parcours',
  navSkills: 'Compétences',
  contactMe: 'Me contacter',
  hello: 'Bonjour, je suis',
  seeProjects: 'Voir mes projets',
  flowAria: "Schéma d'un flux de données : ERP, Kafka, Spring Boot, API, puis écrans Angular et Vue",
  flowErp: 'ERP / SI',
  flowApi: 'API REST / GraphQL',
  expertiseAria: "Domaines d'expertise",
  projectsTitle: 'Projets phares',
  projectsLead: 'Des problèmes concrets rencontrés en mission, et la façon dont je les ai résolus.',
  problem: 'Le problème',
  solution: 'Ma solution',
  techDetail: 'Détail technique',
  chainAria: 'Schéma du flux',
  careerTitle: 'Parcours',
  levelAria: 'Niveau de détail',
  modeEssential: "L'essentiel",
  modeTech: 'Le détail technique',
  clientPrefix: 'pour',
  stackAria: 'Environnement technique',
  skillsTitle: 'Compétences',
  contactTitle: 'Travaillons ensemble',
  contactLead: 'Un poste, une mission ou une question technique : écrivez-moi, je réponds rapidement.',
  formName: 'Nom',
  formCompany: 'Entreprise',
  formOptional: '(facultatif)',
  formMessage: 'Message',
  formSend: "Préparer l'e-mail",
  formNote: "Le message s'ouvre dans votre messagerie, prêt à envoyer.",
  formError: "Indiquez votre nom et votre message pour préparer l'e-mail.",
  mailSubject: 'Contact depuis le portfolio',
  navContact: 'Contact',
  navTop: 'Haut de page',
  paletteTrigger: 'Aller à…',
  paletteTitle: 'Palette de commandes',
  palettePlaceholder: 'Une section, une action…',
  paletteEmpty: 'Aucun résultat',
  paletteGroupGo: 'Aller à',
  paletteGroupDo: 'Actions',
  paletteHint: '↑ ↓ pour choisir · Entrée pour valider · Échap pour fermer',
  actionLang: 'Switch to English',
  actionModeTech: 'Parcours : afficher le détail technique',
  actionModeEssential: "Parcours : afficher l'essentiel",
  actionCopyEmail: 'Copier mon adresse e-mail',
  copied: 'Adresse copiée',
  actionLinkedin: 'Ouvrir mon profil LinkedIn',
  actionGithub: 'Ouvrir mon GitHub',
}

// ---------- Portfolio ----------

const expertise: Expertise[] = [
  {
    icon: 'shield',
    title: 'Identité et sécurité',
    text: "Authentification OAuth2 / OpenID Connect, SSO, migration de fournisseur d'identité, sécurisation des sessions et chiffrement des données sensibles.",
  },
  {
    icon: 'stream',
    title: 'Architectures événementielles',
    text: 'Flux Kafka et RabbitMQ entre systèmes, synchronisation de bases de lecture, intégration avec des ERP et des plateformes tierces.',
  },
  {
    icon: 'layers',
    title: 'Modernisation',
    text: "Découpage de monolithes en microservices, cohabitation de l'ancien et du nouveau, migration de fronts historiques vers Angular et Vue.",
  },
]

const projects: Project[] = [
  {
    title: 'Acceptation des CGU dans le flux OAuth2',
    company: 'Oodrive',
    problem: "Lors de la migration vers Zitadel, l'étape où l'utilisateur accepte les CGU de son entreprise n'existait que dans l'ancien serveur d'identité.",
    solution: "Étape portée dans la bibliothèque d'authentification partagée : la connexion est interrompue, les CGU s'affichent aux couleurs du client, puis la connexion reprend.",
    flow: ['Utilisateur', 'Gateway OAuth2', '401 « step »', 'Page CGU', 'Application'],
    tech: [
      'Redirection sur la réponse 401 « step required », templates Handlebars thémés par client.',
      'Protection CSRF, régénération de session, jeton d’étape avec expiration.',
    ],
    tags: ['Spring Boot', 'OAuth2', 'Spring Security', 'Handlebars'],
  },
  {
    title: 'Synchronisation événementielle vers le front',
    company: 'Mobilize Financial Services',
    problem: 'Les écrans devaient rester rapides et disponibles même quand la plateforme de leasing MILES était lente.',
    solution: 'Le front ne lit plus la base de gestion : les changements sont propagés par Kafka vers une base de lecture MongoDB servie par un BFF Nuxt.',
    flow: ['PostgreSQL', 'Kafka', 'Consumers', 'Nuxt BFF', 'MongoDB', 'Vue 3'],
    tech: [
      'Consommateurs Kafka qui transforment et republient les événements sur des topics dédiés au front.',
      'Nuxt consomme ces topics, alimente MongoDB et expose des routes serveur au front.',
    ],
    tags: ['Kafka', 'Spring Boot 3', 'Nuxt 3', 'MongoDB', 'Vue 3'],
  },
  {
    title: 'Chiffrement des données financières',
    company: 'Mobilize Financial Services',
    problem: 'IBAN et fiches tiers devaient être protégés partout où ils sont stockés ou échangés (PCI-DSS, RGPD).',
    solution: 'Librairie partagée de chiffrement authentifié et de tokenisation, réutilisée par tous les services.',
    flow: ['IBAN', 'AES-GCM 128', 'Jeton', 'Stockage'],
    tech: [
      'AES-GCM : le tag d’authentification détecte toute altération des données chiffrées.',
      '`Cipher` isolé par thread via `ThreadLocal`, car il n’est pas thread-safe.',
    ],
    tags: ['Java 21', 'AES-GCM', 'PCI-DSS', 'RGPD'],
  },
  {
    title: 'POC Kafka + GraphQL pour la planification',
    company: 'Infor',
    problem: "Valider une nouvelle façon d'alimenter l'outil de planification de production avec les données de l'ERP M3.",
    solution: 'Consommation des flux Kafka de M3, validation des données, puis exposition par une API GraphQL et des écrans Angular de démonstration.',
    flow: ['ERP M3', 'Kafka', 'Consumer Java', 'GraphQL', 'Angular'],
    tech: [
      'Désérialisation, transformation et validation des messages, traitement des messages en erreur.',
      'Schéma GraphQL : chaque écran récupère en une requête exactement ce dont il a besoin.',
    ],
    tags: ['Java 21', 'Kafka', 'GraphQL', 'Angular 18'],
  },
  {
    title: 'Déconnexion selon la session du client',
    company: 'Oodrive',
    problem: "L'avertissement de déconnexion arrivait toujours après 29 minutes, même pour un client réglé sur 8 heures.",
    solution: "L'avertissement suit désormais la durée de session de chaque client, sur les 3 bibliothèques Angular partagées par toutes les applications.",
    flow: ['API /me', 'Durée de session', 'Intercepteur HTTP', 'Avertissement'],
    tech: [
      '`setInactivityDelay()` avec un compte à rebours RxJS recalculé.',
      'Démarrage après `ApplicationInitStatus` : corrige les traductions affichées en clés brutes.',
    ],
    tags: ['Angular 19', 'RxJS', 'i18n ICU'],
  },
  {
    title: 'Rate limiting des clients OAuth2',
    company: 'Oodrive',
    problem: 'Le Support devait pouvoir brider ou débloquer une intégration cliente trop bavarde sans développeur.',
    solution: "Écran d'administration des quotas d'appels par client OAuth2, branché sur le moteur de rate limiting du serveur.",
    flow: ['Client OAuth2', 'Filtre Spring', 'Compteur Redis', 'HTTP 429'],
    tech: [
      'Compteur Redis à fenêtre fixe par `client_id` sur `/authorize`, `/token` et `/check_token`.',
      'Écran Angular : configuration, activation, consommation en cours.',
    ],
    tags: ['Angular 19', 'Redis', 'OAuth2'],
  },
]

export const fr: Content = { ui, profile, skills, expertise, projects, experiences }
