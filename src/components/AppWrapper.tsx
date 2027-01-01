import { ErrorBoundary } from '@components/errorBoundary/ErrorBoundary'
import { Footer } from '@components/footer/Footer'
import { skipLink } from '@components/skipLink.css'
import { TopBar } from '@components/topBar/TopBar'
import { WalkThrough } from '@components/walk/WalkThrough'
import { useIsIdle } from '@hooks/useIsIdle'
import { usePage } from '@hooks/usePage'
import { localizeConfig, useTranslation } from '@localization/localize'
import { type QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { page, rooms } from '@styles/rooms.css'
import { trackPageView } from '@utils/analytics'
import { cx } from '@utils/cn'
import '@styles/global.css'
import type { PropsWithChildren } from 'react'
import { lazy, Suspense, useEffect } from 'react'
import { LocalizeProvider } from 'zsk-react-i18n'

const LazyAskAiWidget = lazy(() =>
  import('@components/askAi/AskAiWidget').then((module) => ({ default: module.AskAiWidget })),
)

const AppLayout = ({ children }: PropsWithChildren) => {
  const { t } = useTranslation()
  const { id, path } = usePage()
  const isIdle = useIsIdle()

  useEffect(() => {
    if (isIdle) {
      trackPageView(window.location.pathname)
    }
  }, [isIdle, path])

  return (
    <div className={cx(page, rooms[id ?? 'home'])}>
      <a className={skipLink} href="#main-content">
        {t('common.skipToContent')}
      </a>
      <TopBar />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <WalkThrough />
      {isIdle ? (
        <Suspense fallback={null}>
          <LazyAskAiWidget />
        </Suspense>
      ) : null}
    </div>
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
