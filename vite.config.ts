import babelPlugin from '@rolldown/plugin-babel'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { exec } from 'node:child_process'
import path from 'node:path'
import { loadEnv, type ViteDevServer } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'

const rootDir = import.meta.dirname
const localApiEnv = loadEnv('development', rootDir, 'VITE_ASK_AI_')

const openUrl = (url: string) => {
  const quotedUrl = JSON.stringify(url)

  if (process.platform === 'darwin') {
    exec(`open ${quotedUrl}`)
    return
  }

  if (process.platform === 'win32') {
    exec(`start "" ${quotedUrl}`)
    return
  }

  exec(`xdg-open ${quotedUrl}`)
}

const openBrowserOnStart = () => {
  let hasOpened = false

  return {
    name: 'open-browser-on-start',
    configureServer(server: ViteDevServer) {
      server.httpServer?.once('listening', () => {
        if (hasOpened) {
          return
        }

        hasOpened = true

        const url = process.env.PORTLESS_URL ?? server.resolvedUrls?.local[0]

        if (url) {
          openUrl(url)
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  define: {
    __APP_VERSION__: JSON.stringify(process.env.APP_VERSION ?? new Date().toISOString()),
  },
  resolve: {
    alias: {
      '@': path.resolve(rootDir, 'src'),
      '@assets': path.resolve(rootDir, 'src/assets'),
      '@components': path.resolve(rootDir, 'src/components'),
      '@hooks': path.resolve(rootDir, 'src/hooks'),
      '@localization': path.resolve(rootDir, 'src/localization'),
      '@routes': path.resolve(rootDir, 'src/routes'),
      '@screens': path.resolve(rootDir, 'src/screens'),
      '@services': path.resolve(rootDir, 'src/services'),
      '@stores': path.resolve(rootDir, 'src/stores'),
      '@styles': path.resolve(rootDir, 'src/styles'),
      '@app-types': path.resolve(rootDir, 'src/types'),
      '@utils': path.resolve(rootDir, 'src/utils'),
      '@tests': path.resolve(rootDir, 'tests'),
    },
  },
  server: {
    port: 2222,
    proxy: {
      '/api/ask-ai': {
        target:
          localApiEnv.VITE_ASK_AI_STREAM_URL ||
          localApiEnv.VITE_ASK_AI_API_URL ||
          'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: (url) => url.replace(/^\/api\/ask-ai/, ''),
      },
    },
  },
  // The prebuilt pages are written by a script in Node, which can't load styles from packages.
  ssr: { noExternal: ['zsk-react-error', 'zsk-react-i18n'] },
  build: {
    // One file, so a prebuilt page has all of its styles before the scripts arrive.
    cssCodeSplit: false,
    rolldownOptions: {
      output: isSsrBuild
        ? {}
        : {
            // Libraries every page needs get their own chunks: the first chunk stays under 500 kB, and
            // browsers keep these cached across deploys because they rarely change.
            codeSplitting: {
              groups: [
                {
                  name: 'react',
                  test: /node_modules[\\/](react|react-dom|scheduler|react-router)[\\/]/,
                },
                { name: 'data', test: /node_modules[\\/](@tanstack|ky)[\\/]/ },
                {
                  name: 'i18n',
                  test: /node_modules[\\/](i18next|react-i18next|zsk-react-i18n)[\\/]/,
                },
              ],
            },
          },
    },
  },
  plugins: [
    react(),
    babelPlugin({ presets: [reactCompilerPreset()] }),
    vanillaExtractPlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      manifest: {
        name: 'Shaikh Zeeshan Murshed',
        short_name: 'Zeeshan',
        description: 'Senior frontend engineer in Montréal',
        theme_color: '#f3a9bb',
        background_color: '#f3a9bb',
        display: 'standalone',
        icons: [
          { src: '/images/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/images/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css}'],
        // Three.js is large and only the projects page needs it.
        globIgnores: ['**/clothesline-*.js'],
        cleanupOutdatedCaches: true,
        // Every page has its own HTML, so none of them can stand in for the others.
        navigateFallback: null,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages',
              networkTimeoutSeconds: 4,
              expiration: { maxEntries: 20 },
            },
          },
          {
            // Keep portfolio JSON fresh for returning users while preserving offline fallback.
            urlPattern: /\/portfolio-data-(common|translations-(en|fr))\.json(\?.*)?$/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'portfolio-data-runtime-v1',
              networkTimeoutSeconds: 4,
              cacheableResponse: {
                statuses: [0, 200],
              },
              expiration: {
                maxEntries: 6,
                maxAgeSeconds: 60 * 60 * 24,
              },
            },
          },
        ],
      },
    }),
    openBrowserOnStart(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.css.ts', 'src/main.tsx', 'src/routes/lazyScreens.ts'],
    },
  },
}))
