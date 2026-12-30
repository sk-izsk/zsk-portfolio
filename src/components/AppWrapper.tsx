import { ErrorBoundary } from '@components/errorBoundary/ErrorBoundary'
import { Footer } from '@components/footer/Footer'
import { PageTitle } from '@components/pageTitle/PageTitle'
import { skipLink } from '@components/skipLink.css'
import { TopBar } from '@components/topBar/TopBar'
import { useIsIdle } from '@hooks/useIsIdle'
import { useKeyboardShortcuts } from '@hooks/useKeyboardShortcuts'
import { useMagneticButtons } from '@hooks/useMagneticButtons'
import { usePage } from '@hooks/usePage'
import { useSoundClick } from '@hooks/useSoundClick'
import { localizeConfig, useTranslation } from '@localization/localize'
import { type QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { trackPageView } from '@utils/analytics'
import '@styles/global.css'
import '@styles/themes.css'
import type { PropsWithChildren } from 'react'
import { lazy, Suspense, useEffect } from 'react'
import { LocalizeProvider } from 'zsk-react-i18n'

const LazyAskAiWidget = lazy(() =>
  import('@components/askAi/AskAiWidget').then((module) => ({ default: module.AskAiWidget })),
)

const AppLayout = ({ children }: PropsWithChildren) => {
  const { t } = useTranslation()
  const { id: pageId, path } = usePage()
  const isIdle = useIsIdle()

  useKeyboardShortcuts()
  useSoundClick()
  useMagneticButtons()

  useEffect(() => {
    if (isIdle) {
      trackPageView(window.location.pathname)
    }
  }, [isIdle, path])

  return (
    <>
      <a className={skipLink} href="#main-content">
        {t('common.skipToContent')}
      </a>
      <TopBar />
      <main id="main-content" tabIndex={-1}>
        <PageTitle />
        {children}
      </main>
      {/* Home ends on its own last word. */}
      {pageId === 'home' ? null : <Footer />}
      {isIdle ? (
        <Suspense fallback={null}>
          <LazyAskAiWidget />
        </Suspense>
      ) : null}
    </>
  )
}

interface AppWrapperProps extends PropsWithChildren {
  queryClient: QueryClient
}

export const AppWrapper = ({ queryClient, children }: AppWrapperProps) => {
  return (
    <ErrorBoundary>
      <LocalizeProvider config={localizeConfig}>
        <QueryClientProvider client={queryClient}>
          <AppLayout>{children}</AppLayout>
        </QueryClientProvider>
      </LocalizeProvider>
    </ErrorBoundary>
  )
}
