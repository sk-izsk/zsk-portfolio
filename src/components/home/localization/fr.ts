export const homeFr = {
  title: 'Shaikh Zeeshan Murshed — Ingénieur frontend senior',
  seoTitle: 'Zeeshan, ingénieur frontend senior',
  seoDescription:
    'Zeeshan, ingénieur frontend senior à Montréal : plus de 7 ans à bâtir des produits React et TypeScript, des SDK partagés, des bibliothèques de composants et des outils IA.',
  hero: {
    telemetry: 'MONTRÉAL, QC · 7+ ANS · REACT & TYPESCRIPT',
    availability: 'Disponible · Télétravail et Canada',
    name: 'Shaikh Zeeshan Murshed',
    role: 'Ingénieur frontend senior',
    resume: 'Ouvrir mon CV',
    askAi: 'Interroger l’IA',
    directLabel: 'Direct :',
  },
  schematic: {
    header: 'ARCHITECTURE SYSTÈME',
    status: '4 COUCHES',
    readoutLabel: 'Couche sélectionnée',
    layers: {
      ui: {
        num: '01',
        title: 'Systèmes UI',
        stack: 'React 19 · Storybook · WCAG AA',
        detail:
          'Fusion de trois copies de l’interface en une bibliothèque Storybook conforme WCAG AA, réduisant le code d’interface en double d’environ deux tiers (estimation).',
        links: {
          demo: 'Démo bibliothèque',
          project: 'Bibliothèque UI',
        },
      },
      platform: {
        num: '02',
        title: 'Plateforme et SDK',
        stack: 'SDK Node et React · single-spa SSO · Next.js',
        detail:
          'Création de SDK Node.js et React versionnés adoptés par l’équipe et des clients tiers, de micro-frontends single-spa d’authentification et de paiement, et d’une plateforme de réservation Next.js.',
        links: {
          sdks: 'SDK partagés',
          booking: 'Réservation de salles',
        },
      },
      performance: {
        num: '03',
        title: 'Performance',
        stack: 'Web Workers · Virtualisation · Vite',
        detail:
          'Analyse CSV jusqu’à 5 Mo hors du fil principal, virtualisation de longs tableaux, abonnements par champ pour les formulaires et migration de CRA vers Vite (bundle réduit environ de moitié, estimation).',
        links: {
          tables: 'Banc tableau 10k',
          uploads: 'Banc worker CSV',
        },
      },
      ai: {
        num: '04',
        title: 'IA appliquée',
        stack: 'Serveurs MCP · FastAPI + Redis · Évaluation LLM',
        detail:
          'Serveurs MCP sur mesure pour la doc SDK et les vérifications Figma, backend FastAPI en streaming avec cache Redis pour ce site, et évaluation de réponses de LLM.',
        links: {
          askAi: 'Portfolio Ask AI',
          tubewise: 'Tubewise',
        },
      },
    },
  },
  metrics: {
    swift: {
      value: '5+ ans',
      label: 'SaaS d’entreprise chez SwiftConnect',
      note: 'Nov. 2020 – mars 2026',
    },
    duplicate: {
      value: '~2/3',
      label: 'Code UI dupliqué en moins',
      note: 'Estimation · 1 bibliothèque',
    },
    alfred: {
      value: '41',
      label: 'Workflows Alfred 6 publiés',
      note: 'Monorepo MIT · TypeScript et Bun',
    },
    writing: {
      value: '22',
      label: 'Articles techniques hebdomadaires',
      note: 'React, performance et IA',
    },
  },
  featured: {
    eyebrow: '01 / PROJETS CLÉS',
    title: 'Systèmes et réalisations',
    allProjects: 'Voir les {{count}} projets',
    inspect: 'Lire l’étude de cas',
    liveDemo: 'Essayer la démo',
  },
  bench: {
    eyebrow: '02 / BANC INTERACTIF',
    title: 'Sept problèmes réglés au travail, en direct',
    body: 'De petites copies tirées de SwiftConnect à tester vous-même : formulaires, bibliothèque UI, lecture CSV en arrière-plan, tableau de 10 000 lignes, sessions renouvelables, courriels modifiables et journaux d’erreurs.',
    cta: 'Ouvrir le banc complet',
    items: {
      forms: 'Formulaires ciblés',
      library: 'Bibliothèque UI',
      uploads: 'Lecture CSV worker',
      tables: 'Tableau 10k lignes',
      sessions: 'Sessions glissantes',
      emails: 'Courriels modifiables',
      errors: 'Journaux lisibles',
    },
  },
  career: {
    eyebrow: '03 / PARCOURS',
    title: 'Expérience',
    fullHistory: 'Parcours complet',
    period: '{{from}} – {{to}}',
    since: '{{from}} – Aujourd’hui',
    months: '{{count}} mois',
  },
  writing: {
    eyebrow: '04 / ARTICLES',
    title: 'Derniers articles',
    allPosts: 'Les {{count}} articles',
  },
  contactPlate: {
    eyebrow: '05 / SUITE',
    title: 'Vous recrutez en frontend senior, full-stack ou IA appliquée ?',
    body: 'Basé à Montréal. Disponible à distance pour des équipes au Canada, aux États-Unis ou ailleurs, ou prêt à déménager dans n’importe quelle ville canadienne.',
    resume: 'Ouvrir mon CV',
    contact: 'Contact et rendez-vous',
    askAi: 'Demander à l’IA',
    copyEmail: 'Copier le courriel',
    copied: 'Courriel copié',
    copyFailed: 'Copie impossible',
  },
} as const
