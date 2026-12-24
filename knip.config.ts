import type { KnipConfig } from 'knip'

const config: KnipConfig = {
  entry: [
    // Built and called by scripts/build-site.mjs.
    'src/entry-server.tsx',
    'scripts/*.mjs',
  ],
  project: ['scripts/*.mjs', 'src/**/*.{ts,tsx}', 'tests/**/*.{ts,tsx}', '!src/vite-env.d.ts'],
  // How vite.config.ts opens the browser on Windows and Linux.
  ignoreBinaries: ['start', 'xdg-open'],
}

export default config
