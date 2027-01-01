import { Button } from '@components/common/button/Button'
import { BrokenDoor } from '@components/door/BrokenDoor'
import {
  errorAdvice,
  errorCopy,
  errorDoor,
  errorInner,
  errorScreen,
  errorTitle,
} from '@components/errorBoundary/errorBoundary.css'
import type { PropsWithChildren } from 'react'
import React, { useEffect } from 'react'
import { ErrorBoundary as ZskErrorBoundary } from 'zsk-react-error'

// Translations, data and the router may be what broke, so this screen brings its own words.
const TEXTS = {
  en: {
    title: 'Something jammed',
    advice: 'Reload to get the newest version. If it happens again, email me and I’ll fix it.',
    reload: 'Reload the page',
  },
  fr: {
    title: 'Quelque chose s’est bloqué',
    advice:
      'Rechargez pour obtenir la dernière version. Si ça se reproduit, écrivez-moi et je vais régler ça.',
    reload: 'Recharger la page',
  },
}

const CHUNK_RELOAD_GUARD = 'zsk-chunk-reload-attempted'

const getLanguage = (): 'en' | 'fr' => {
  if (typeof window === 'undefined') {
    return 'en'
  }

  const { pathname } = window.location

  return pathname === '/fr' || pathname.startsWith('/fr/') ? 'fr' : 'en'
}

const buildCacheBustedUrl = () => {
  const url = new URL(window.location.href)
  url.searchParams.set('_reboot', Date.now().toString())
  return url.toString()
}

const isChunkLoadError = (error: unknown) => {
  const message = error instanceof Error ? error.message : String(error)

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
  const text = TEXTS[getLanguage()]
  const chunkLoadError = isChunkLoadError(error)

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
      <div className={errorInner}>
        <div className={errorCopy}>
          <h1 className={errorTitle}>{text.title}</h1>
          <p className={errorAdvice}>{text.advice}</p>
          <Button type="button" onClick={() => void handleRecover()}>
            {text.reload}
          </Button>
        </div>
        <BrokenDoor className={errorDoor} />
      </div>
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
