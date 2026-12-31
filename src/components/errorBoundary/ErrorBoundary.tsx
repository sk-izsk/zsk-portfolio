import { Button } from '@components/common/button/Button'
import { errorDetails, errorScreen } from '@components/errorBoundary/errorBoundary.css'
import { getLanguageFromPath } from '@routes/paths'
import type { PropsWithChildren } from 'react'
import React, { useEffect, useMemo } from 'react'
import { ErrorBoundary as ZskErrorBoundary } from 'zsk-react-error'

// Translations may be what broke, so this screen brings its own words.
const TEXTS = {
  en: {
    title: 'This page stopped working',
    advice: 'Reload to get the newest version. If it happens again, email me and I’ll fix it.',
    reload: 'Reload the page',
  },
  fr: {
    title: 'Cette page ne fonctionne plus',
    advice:
      'Rechargez pour obtenir la dernière version. Si ça se reproduit, écrivez-moi et je vais régler ça.',
    reload: 'Recharger la page',
  },
}

const CHUNK_RELOAD_GUARD = 'zsk-chunk-reload-attempted'

const buildCacheBustedUrl = () => {
  const url = new URL(window.location.href)
  url.searchParams.set('_reboot', Date.now().toString())
  return url.toString()
}

const isChunkLoadError = (error: unknown) => {
  const message = (error as Error | undefined)?.message ?? String(error)

  return (
    message.includes('Failed to fetch dynamically imported module') ||
    message.includes('Loading chunk') ||
    message.includes('ChunkLoadError')
  )
}

interface ErrorFallbackProps {
  error: unknown
}

const ErrorFallback: React.FC<ErrorFallbackProps> = ({ error }) => {
  const text = TEXTS[getLanguageFromPath(window.location.pathname)]
  const chunkLoadError = useMemo(() => isChunkLoadError(error), [error])

  useEffect(() => {
    if (!chunkLoadError) {
      return
    }

    const hasReloaded = window.sessionStorage.getItem(CHUNK_RELOAD_GUARD)

    if (hasReloaded) {
      return
    }

    window.sessionStorage.setItem(CHUNK_RELOAD_GUARD, 'true')
    window.location.replace(buildCacheBustedUrl())
  }, [chunkLoadError])

  const handleRecover = async () => {
    window.sessionStorage.removeItem(CHUNK_RELOAD_GUARD)

    try {
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations()
        await Promise.all(registrations.map((registration) => registration.unregister()))
      }

      if ('caches' in window) {
        const cacheKeys = await window.caches.keys()
        await Promise.all(cacheKeys.map((key) => window.caches.delete(key)))
      }
    } catch {
      // Best effort only: do not block reload if cleanup fails.
    }

    window.location.replace(buildCacheBustedUrl())
  }

  return (
    <div className={errorScreen}>
      <h1>{text.title}</h1>
      <p>{text.advice}</p>
      <pre className={errorDetails}>{(error as Error)?.message ?? String(error)}</pre>
      <Button type="button" onClick={() => void handleRecover()}>
        {text.reload}
      </Button>
    </div>
  )
}

export const ErrorBoundary: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <ZskErrorBoundary fallbackRender={({ error }) => <ErrorFallback error={error} />}>
      {children}
    </ZskErrorBoundary>
  )
}
