import App from '@/App'
import { getLanguageBase, getLanguageFromPath } from '@routes/paths'
import { getPortfolioQuery } from '@services/api'
import { createQueryClient } from '@services/queryClient'
import { useThemeStore } from '@stores/themeStore'
import { rememberVisit } from '@utils/opening/gate'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { registerSW } from 'virtual:pwa-register'

const isLocalhost =
  globalThis.location.hostname === 'localhost' || globalThis.location.hostname === '127.0.0.1'

if (import.meta.env.PROD && !isLocalhost) {
  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      void updateSW(true)
    },
  })
}

rememberVisit(useThemeStore.getState().look)

const root = document.getElementById('root')!
const language = getLanguageFromPath(window.location.pathname)
const queryClient = createQueryClient()
const app = (
  <StrictMode>
    <BrowserRouter basename={getLanguageBase(language)}>
      <App queryClient={queryClient} />
    </BrowserRouter>
  </StrictMode>
)

if (root.firstElementChild) {
  // The page is already readable. React may only take over once it has the same data to show.
  void queryClient.prefetchQuery(getPortfolioQuery(language)).then(() => hydrateRoot(root, app))
} else {
  createRoot(root).render(app)
}
