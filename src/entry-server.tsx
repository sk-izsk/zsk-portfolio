import App from '@/App'
import type { AppLanguage } from '@localization/index'
import { getLanguageBase, getLocalizedPath } from '@routes/paths'
import {
  getPortfolioFiles,
  getPortfolioQuery,
  mergePortfolioData,
  type PortfolioCommonData,
  type PortfolioTranslations,
} from '@services/api'
import { createQueryClient } from '@services/queryClient'
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import { changeLanguage } from 'zsk-react-i18n'

export { getSiteFiles } from '@utils/siteFiles'
export { getAllPaths } from '@routes/paths'
export { getPortfolioFiles, mergePortfolioData }

// React writes the tags that belong in the head before everything else.
const HEAD_TAGS = /^(?:<title>.*?<\/title>|<meta [^>]*>|<link [^>]*>)+/s

/** Writes one page as HTML, for scripts/build-site.mjs. */
export const renderPage = async (
  path: string,
  language: AppLanguage,
  common: PortfolioCommonData,
  translations: PortfolioTranslations,
) => {
  const queryClient = createQueryClient()

  queryClient.setQueryData(
    getPortfolioQuery(language).queryKey,
    mergePortfolioData(common, translations),
  )
  await changeLanguage(language)

  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter
        basename={getLanguageBase(language)}
        location={getLocalizedPath(path, language)}
      >
        <App queryClient={queryClient} />
      </StaticRouter>
    </StrictMode>,
    {
      // Above this size React would move content into a script at the end of the page.
      progressiveChunkSize: Infinity,
      onError: (error) => {
        throw error
      },
    },
  )
  const html = await new Response(prelude).text()
  const head = HEAD_TAGS.exec(html)?.[0] ?? ''

  queryClient.clear()

  return { head, body: html.slice(head.length) }
}
