export const homeEn = {
  title: 'Shaikh Zeeshan Murshed — Senior Frontend Engineer',
  seoTitle: 'Zeeshan, senior frontend engineer',
  seoDescription:
    'Zeeshan, senior frontend engineer in Montréal with 7+ years building React and TypeScript products, shared SDKs, component libraries, and applied AI tools.',
  hero: {
    telemetry: 'MONTRÉAL, QC · 7+ YEARS · REACT & TYPESCRIPT',
    availability: 'Open to roles · Remote & Canada',
    name: 'Shaikh Zeeshan Murshed',
    role: 'Senior Frontend Engineer',
    resume: 'Open resume',
    askAi: 'Ask AI about my work',
    directLabel: 'Direct:',
  },
  schematic: {
    header: 'SYSTEM ARCHITECTURE',
    status: '4 LAYERS',
    readoutLabel: 'Selected layer',
    layers: {
      ui: {
        num: '01',
        title: 'UI Systems',
        stack: 'React 19 · Storybook · WCAG AA',
        detail:
          'Merged three duplicate app UIs into one Storybook-backed component library with automated and screen-reader WCAG AA checks, cutting duplicate UI code by about two thirds (estimate).',
        links: {
          demo: 'Try library demo',
          project: 'Shared UI library',
        },
      },
      platform: {
        num: '02',
        title: 'Platform & SDKs',
        stack: 'Node & React SDKs · single-spa SSO · Next.js',
        detail:
          'Built versioned Node.js and React SDKs adopted across the frontend team and third-party customers, plus single-spa auth/checkout micro-frontends and a Next.js booking platform.',
        links: {
          sdks: 'Shared SDKs',
          booking: 'Room booking',
        },
      },
      performance: {
        num: '03',
        title: 'Performance',
        stack: 'Web Workers · Virtualization · Vite',
        detail:
          'Moved CSV parsing up to 5 MB off the main thread, virtualized heavy access tables, replaced broad form redraws with per-field subscriptions, and migrated CRA apps to Vite (roughly half the bundle, estimate).',
        links: {
          tables: 'Try table rig',
          uploads: 'Try worker rig',
        },
      },
      ai: {
        num: '04',
        title: 'Applied AI',
        stack: 'MCP Servers · FastAPI + Redis · LLM Eval',
        detail:
          'Built custom MCP servers for SDK docs and Figma design-contract checks, shipped this site’s streaming Ask AI backend with Redis caching and rate limiting, and evaluate LLM reasoning quality.',
        links: {
          askAi: 'Portfolio Ask AI',
          tubewise: 'Tubewise',
        },
      },
    },
  },
  metrics: {
    swift: {
      value: '5+ yrs',
      label: 'Enterprise SaaS at SwiftConnect',
      note: 'Nov 2020 – Mar 2026',
    },
    duplicate: {
      value: '~2/3',
      label: 'Less duplicate UI across 3 apps',
      note: 'Estimate · 1 shared library',
    },
    alfred: {
      value: '41',
      label: 'Released Alfred 6 workflows',
      note: 'MIT monorepo · TypeScript & Bun',
    },
    writing: {
      value: '22',
      label: 'Weekly technical articles',
      note: 'React, performance & AI',
    },
  },
  featured: {
    eyebrow: '01 / SELECTED WORK',
    title: 'Key systems & builds',
    allProjects: 'View all {{count}} projects',
    inspect: 'Read case study',
    liveDemo: 'Try rig',
  },
  bench: {
    eyebrow: '02 / INTERACTIVE BENCH',
    title: 'Seven problems fixed at work, running live',
    body: 'Small working copies from SwiftConnect you can poke at yourself: form re-renders, shared UI updates, Web Worker CSV parsing, 10,000-row virtualization, rolling sessions, editable emails, and readable error logs.',
    cta: 'Open the full bench',
    items: {
      forms: 'Per-field forms',
      library: 'Shared UI library',
      uploads: 'Worker CSV parser',
      tables: '10k-row table',
      sessions: 'Rolling sessions',
      emails: 'Editable emails',
      errors: 'Plain error logs',
    },
  },
  career: {
    eyebrow: '03 / TRACK RECORD',
    title: 'Experience',
    fullHistory: 'Full history',
    period: '{{from}} – {{to}}',
    since: '{{from}} – Present',
    months: '{{count}} mo',
  },
  writing: {
    eyebrow: '04 / WRITING',
    title: 'Latest articles',
    allPosts: 'All {{count}} posts',
  },
  contactPlate: {
    eyebrow: '05 / NEXT STEP',
    title: 'Hiring for senior frontend, full-stack, or applied AI?',
    body: 'Based in Montréal. Open to remote roles for teams in Canada, the US, or worldwide, or relocating to any city in Canada.',
    resume: 'Open resume',
    contact: 'Contact & booking',
    askAi: 'Ask AI',
    copyEmail: 'Copy email',
    copied: 'Email copied',
    copyFailed: 'Copy failed',
  },
} as const
