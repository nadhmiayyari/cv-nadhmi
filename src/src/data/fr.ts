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
  email: 'nadhmii.ayarii@gmail.com',
  phone: '',
  linkedin: 'https://www.linkedin.com/in/ayari-nadhmi',
  github: 'https://github.com/nadhmiayyari',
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
    period: "Juin 2026 – aujourd'hui",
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
        title: 'Fiabilisation du WebSocket du carnet d’adresses',
        why: 'Les utilisateurs non-administrateurs recevaient un refus (403) relancé toutes les 500 ms, sans fin.',
        tech: [
          'Connexion STOMP ouverte au premier `listenTopic` ou `sendMessage`, et non plus à l’injection du service.',
          'Backoff exponentiel (1, 2, 4, 8 s, plafonné à 30 s), arrêt après 5 échecs, compteur remis à zéro à chaque connexion réussie.',
        ],
      },
      {
        title: 'Rebranding produit Oodrive Meet → Board',
        why: "Le produit Oodrive Meet devient Board : le nom, le logo et la couleur devaient changer partout en même temps, sans incohérence entre les applications.",
        tech: [
          '`oui-resources` (design system) : ajout de la nouvelle couleur produit Board dans les variables de style.',
          '`ng-asgard-admin-common` (bibliothèque Angular commune) : couleur Meet alignée sur la couleur de marque Board, publiée en version 27.24.0.',
          '`asgard-home-frontend` (portail utilisateur) : nouveau logo et nouvelle couleur Board, correction de la casse « Board » dans le fichier de traduction.',
          '`asgard-admin-frontend` (portail d\u2019administration) : remplacement des références Meet par Board et mise à jour des traductions de la signature électronique.',
          '`asgard-admin-emails` (templates d\u2019e-mails transactionnels) : nouveau logo Board et correction de la hauteur de l\u2019image dans les e-mails.',
          '`asgard-home` (backend du portail) : montée de version du front embarqué pour livrer le rebranding.',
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
        title: 'Spike : transformation en masse de contacts en utilisateurs',
        why: "Après la transformation de plusieurs contacts en utilisateurs, aucun message de succès ne s'affichait et la liste ne se rafraîchissait pas : l'administrateur ne savait pas si l'opération avait réussi.",
        tech: [
          'Reproduction du scénario sur 50 contacts (licences, stockage, option « Contact to User »).',
          'Analyse du traitement asynchrone et compte rendu technique avec les pistes de correction (notification de fin, rafraîchissement de la liste).',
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
        title: 'Intégration des bibliothèques dans les applications',
        why: "Livrer les évolutions des bibliothèques partagées dans les applications sans casser les versions en production.",
        tech: [
          'Montée de version coordonnée de `ng-oui-application-header`, `ng-oo-core`, `ng-oo-platform` et `ng-asgard-admin-common` dans le portail utilisateur.',
          'Branches snapshot, tags de release et changelogs générés à partir des Conventional Commits.',
        ],
      },
      {
        title: 'Qualité et outillage front-end',
        why: 'Rendre le code plus simple à maintenir et les livraisons plus sûres sur une dizaine de bibliothèques partagées.',
        tech: [
          'Refactoring de l’héritage vers la composition : `refreshableList()`, `DestroyRef`, `takeUntilDestroyed()`, pipe pur `DaysSincePipe`. Présentation interne sur le sujet.',
          'Montée de version Angular 19.2.24, configuration ESLint partagée (flat config), releases en semver avec Conventional Commits et commitlint sur GitLab CI.',
                  ],
      },
      {
        title: 'Incidents de production et performances',
        why: 'Garantir la disponibilité d\u2019une plateforme utilisée chaque jour par de grands groupes.',
        tech: ['Analyse des incidents complexes et de leur cause, optimisation des requêtes et des traitements, sécurisation des processus métier critiques.'],
      },
      {
        title: 'Accompagnement de l\u2019équipe',
        why: 'Faire monter en compétence les nouveaux arrivants sur une architecture en pleine migration.',
        tech: ['Onboarding technique, partage de connaissances sur l\u2019architecture, aide au développement, revues de code et application de SOLID et Clean Code.'],
      },
    ],
    stack: ['Java 25', 'Spring Boot', 'Spring Security', 'OAuth2 / OpenID Connect', 'Zitadel', 'Handlebars', 'PostgreSQL', 'Angular 19', 'RxJS', 'STOMP / WebSocket', 'Jest', 'GitLab CI', 'SonarQube'],
  },
  {
    company: 'Teamwill',
    client: 'Mobilize Financial Services',
    role: 'Développeur Full Stack Senior',
    period: 'Avril 2025 – mai 2026',
    project: 'Intégration du SI interne avec la plateforme de leasing MILES',
    context:
      "Mobilize Financial Services finance et gère des contrats de leasing automobile. Le projet relie son système d'information à la plateforme MILES, avec un front découplé qui lit des données préparées à l'avance.",
    tasks: [
      {
        title: 'Orchestration des flux de financement et de leasing',
        why: 'Faire circuler les dossiers et les contrats entre le SI interne et MILES de façon fiable.',
        tech: [
          'Services Spring Boot 3 / Java 21 qui appellent les APIs MILES, mapping DTO ↔ modèle métier, gestion des erreurs et des timeouts.',
          'APIs REST sécurisées (OAuth2) et documentées avec OpenAPI.',
        ],
      },
      {
        title: 'Traitements batch',
        why: 'Traiter en masse les dossiers et les échanges planifiés avec MILES, en dehors des heures de forte activité.',
        tech: ['Jobs Spring Batch (lecture, traitement, écriture par lots), reprise sur erreur et suivi des exécutions.'],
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
          'Tokenisation des IBAN et des fiches tiers.',
        ],
      },
      {
        title: 'Propositions techniques et POC (hors demande du client)',
        why: "Améliorer la fiabilité et les performances de la librairie de chiffrement et des publications d'événements, à mon initiative.",
        tech: [
          'POC : `Cipher` isolé par thread via `ThreadLocal`, car il n’est pas thread-safe, pour éviter de le recréer à chaque chiffrement.',
          'POC : actions exécutées après le commit, pattern déjà utilisé chez LittleBig Connection : `ThreadLocal.withInitial(ArrayList::new)` alimenté pendant la transaction, vidé dans `afterTransactionCompletion()` d’un intercepteur Hibernate.',
          '`remove()` systématique pour éviter les fuites mémoire sur les threads réutilisés du pool.',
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
      {
        title: 'Suivi de production',
        why: 'Garder les flux de financement fiables une fois en production.',
        tech: ['Analyse des anomalies, gestion des retours de production (MCO), propositions de solutions techniques, cérémonies Scrum avec les équipes métier et les experts MILES.'],
      },
    ],
    stack: ['Java 21', 'Spring Boot 3', 'Spring Batch', 'Kafka', 'JPA / Hibernate', 'PostgreSQL', 'MongoDB', 'Nuxt 3', 'Vue 3', 'TypeScript', 'OpenAPI', 'SonarQube', 'Maven'],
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
    period: 'Mars 2022 – janvier 2024',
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
        title: 'APIs REST et intégrations',
        why: 'Connecter la plateforme aux outils des clients grands comptes (achats, facturation).',
        tech: ['Conception et développement d\u2019APIs REST et de services métier Spring Boot consommés par le front et par les systèmes des clients.'],
      },
      {
        title: 'Front GWT et Angular en parallèle',
        why: 'Continuer à livrer des fonctionnalités sur toute la plateforme pendant la migration de l’interface.',
        tech: ['Évolution des modules historiques en GWT et nouveaux modules en Angular 11 / PrimeNG, optimisation des tableaux à fort volume.'],
      },
      {
        title: 'Front : tableau des candidatures (propositions)',
        why: 'Permettre aux acheteurs de retrouver vite une candidature parmi des centaines de propositions de prestataires.',
        tech: [
          'Barre de recherche globale sur le tableau des propositions.',
          'Filtres sur les colonnes statut et disponibilité, réinitialisation des filtres, tri sur les dates de création et de modification et sur la colonne profil.',
          'Masquage du nom du candidat dans la page tant que les règles métier ne l’autorisent pas.',
        ],
      },
      {
        title: 'Front : nouvelle modale de détail d’une proposition',
        why: 'Réunir dans un seul écran tout ce qu’il faut pour comparer, négocier et sélectionner un prestataire.',
        tech: [
          'Intégration de la nouvelle modale de détail, section résumé du projet.',
          'Tableau comparatif des propositions et onglet Négociation (prix soumis, prix initial du fournisseur, acceptation d’une offre).',
          'Actions depuis la modale : planifier un entretien, valider la sélection, afficher le formulaire au clic sur « Sélectionner », marquer une proposition comme spam.',
          'Popin de conseils affichée uniquement à la première visite, script Pendo pour le suivi d’usage.',
        ],
      },
      {
        title: 'Actions exécutées après le commit',
        why: 'N’envoyer les e-mails et ne lancer l’indexation que si la transaction est réellement validée.',
        tech: [
          'Actions et demandes d’indexation stockées par thread avec `ThreadLocal.withInitial()`, exécutées dans `afterTransactionCompletion()` d’un intercepteur Hibernate.',
          'Nettoyage par `remove()` après chaque transaction pour éviter les fuites mémoire sur les threads réutilisés.',
        ],
      },
      {
        title: 'Git flow et livraison',
        why: 'Livrer chaque version sans mélanger les développements en cours et les correctifs urgents.',
        tech: [
          'Une branche par ticket Jira, préfixée par type : `feature/LBC-xxxxx`, `bug/`, `defect/`, `hotfix/`, `poc/`, commits préfixés `[LBC-xxxxx]`.',
          'Merge requests GitLab vers une branche `release/x.y.z` (ou une release de fonctionnalité comme `release/proposal-details`), puis merge de la release dans `master` et passage à la version `-SNAPSHOT` suivante.',
          'Pipeline GitLab CI : build Maven, tests unitaires et d’intégration, SonarQube, scan Trivy, image Docker, migrations Liquibase ; traductions synchronisées avec Phrase.',
        ],
      },
      {
        title: 'Qualité',
        why: 'Sécuriser une migration où chaque régression touche des clients grands comptes.',
        tech: ['TDD, JUnit 5, tests d’intégration et de mutation, plus de 90 % de couverture, revues de code.'],
      },
    ],
    stack: ['Java 11 → 17', 'Spring Boot 2 → 3', 'DDD', 'Microservices', 'RabbitMQ', 'CDC', 'MySQL', 'MongoDB', 'GWT', 'Angular 11', 'PrimeNG', 'JUnit 5', 'GitLab', 'GitLab CI', 'Git flow'],
  },
  {
    company: 'Sofrecom (groupe Orange)',
    client: 'Orange France',
    role: 'Développeur Full Stack',
    period: 'Décembre 2019 – février 2022',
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
      'Tokenisation des IBAN et des fiches tiers, librairie réutilisée par tous les services.',
      'POC proposé hors demande du client : `Cipher` isolé par thread via `ThreadLocal`, car il n’est pas thread-safe.',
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
    title: 'Rebranding Meet → Board sur 6 dépôts',
    company: 'Oodrive',
    problem: 'Le produit Oodrive Meet change de nom : logo, couleur et textes devaient basculer ensemble sur les portails, les e-mails et le design system.',
    solution: "Changement propagé dans l'ordre des dépendances : d'abord le design system et la bibliothèque commune, puis les portails, les e-mails et les traductions.",
    flow: ['Design system', 'Bibliothèque commune', 'Portails', 'E-mails', 'Traductions'],
    tech: [
      'Couleur de marque ajoutée dans `oui-resources`, alignée dans `ng-asgard-admin-common` 27.24.0, puis montée dans les portails.',
      'Logos et références Meet → Board dans `asgard-home-frontend`, `asgard-admin-frontend` et les templates `asgard-admin-emails`.',
      'Fichiers de traduction mis à jour, casse « Board » corrigée, backend `asgard-home` livré avec le nouveau front.',
    ],
    tags: ['Angular', 'Design system', 'i18n', 'E-mails'],
  },
  {
    title: 'Découpage d\u2019un monolithe en microservices',
    company: 'LittleBig Connection',
    problem: "Un monolithe Java 11 devenu difficile à faire évoluer, utilisé chaque jour par de grands groupes : impossible de tout réécrire d'un coup.",
    solution: "Extraction progressive des domaines métier en microservices, avec synchronisation des données par CDC et échanges asynchrones par RabbitMQ, pendant que l'ancien système continue de tourner.",
    flow: ['Monolithe', 'CDC', 'Microservices', 'RabbitMQ', 'GWT + Angular'],
    tech: [
      'Microservices Java 17 / Spring Boot 3 modélisés en DDD (agrégats, contextes délimités).',
      'Capture des changements de la base MySQL du monolithe vers les nouveaux services, `@RabbitListener` avec relances.',
      'TDD et tests de mutation : plus de 90 % de couverture.',
      'Git flow : branches `feature/`, `bug/`, `hotfix/` par ticket Jira, merge requests vers `release/x.y.z` puis `master`.',
    ],
    tags: ['Java 17', 'Spring Boot 3', 'DDD', 'RabbitMQ', 'CDC', 'Git flow'],
  },
  {
    title: 'Module Propositions : tableau et modale de détail',
    company: 'LittleBig Connection',
    problem: 'Les acheteurs devaient comparer, négocier et sélectionner des prestataires parmi des centaines de propositions, sur plusieurs écrans.',
    solution: 'Un tableau des propositions avec recherche et filtres, et une modale de détail unique pour comparer, négocier et décider.',
    flow: ['Tableau', 'Recherche + filtres', 'Modale de détail', 'Négociation', 'Sélection'],
    tech: [
      'Recherche globale, filtres statut et disponibilité, tris sur les dates et le profil.',
      'Modale : résumé du projet, tableau comparatif, onglet Négociation, entretien, validation, spam.',
    ],
    tags: ['Angular', 'PrimeNG', 'GWT', 'Spring Boot'],
  },
  {
    title: 'Actions exécutées après le commit (ThreadLocal)',
    company: 'LittleBig Connection · Teamwill',
    problem: 'Un e-mail ou un événement pouvait partir pour une transaction finalement annulée : le système annonçait quelque chose qui n’existait pas en base.',
    solution: 'Les actions sont mises en attente par thread pendant la transaction et exécutées seulement après le commit. Pattern utilisé chez LittleBig, puis proposé chez Teamwill (MFS) sous forme de POC, hors demande du client.',
    flow: ['Requête', 'Transaction', 'ThreadLocal', 'Commit', 'E-mail / Kafka'],
    tech: [
      '`ThreadLocal.withInitial(ArrayList::new)` alimenté pendant la transaction, vidé dans `afterTransactionCompletion()` d’un intercepteur Hibernate.',
      '`remove()` systématique pour éviter les fuites mémoire sur les threads réutilisés du pool.',
    ],
    tags: ['Java', 'Hibernate', 'ThreadLocal', 'Kafka'],
  },
]

export const fr: Content = { ui, profile, skills, expertise, projects, experiences }
