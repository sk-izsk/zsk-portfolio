import { ErrorBoundary } from '@components/errorBoundary/ErrorBoundary'
import { FrameNav } from '@components/frame/FrameNav'
import { TitleBlock } from '@components/frame/TitleBlock'
import * as frameStyles from '@components/frame/frame.css'
import { skipLink } from '@components/skipLink.css'
import { useIsIdle } from '@hooks/useIsIdle'
import { usePage } from '@hooks/usePage'
import { localizeConfig, useTranslation } from '@localization/localize'
import { type QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { trackPageView } from '@utils/analytics'
import '@styles/global.css'
import '@styles/themes.css'
import '@styles/draft.css'
import type { PropsWithChildren } from 'react'
import { lazy, Suspense, useEffect } from 'react'
import { LocalizeProvider } from 'zsk-react-i18n'

const LazyAskAiWidget = lazy(() =>
  import('@components/askAi/AskAiWidget').then((module) => ({ default: module.AskAiWidget })),
)

const AppLayout = ({ children }: PropsWithChildren) => {
  const { t } = useTranslation()
  const { path } = usePage()
  const isIdle = useIsIdle()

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
      <FrameNav />
      <div className={frameStyles.content}>
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <TitleBlock />
      </div>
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
