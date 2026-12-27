import page from '../../index.html?raw'
import netlifyConfig from '../../netlify.toml?raw'
import { expect, it } from 'vitest'

// The browser blocks the script when its hash is missing, which breaks the theme and the French redirect.
it('allows the inline script of index.html in the Content-Security-Policy', async () => {
  const scripts = [...page.matchAll(/<script>(.*?)<\/script>/gs)].map(([, script]) => script)
  expect(scripts).toHaveLength(1)

  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(scripts[0]))
  const hash = btoa(String.fromCharCode(...new Uint8Array(digest)))

  expect(netlifyConfig).toContain(`'sha256-${hash}'`)
})
