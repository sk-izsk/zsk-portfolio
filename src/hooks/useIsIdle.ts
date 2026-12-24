import { useEffect, useState } from 'react'

const MAX_WAIT_MS = 1500

// True once the page has loaded and the browser has nothing better to do. Extras wait for it.
export const useIsIdle = () => {
  const [isIdle, setIsIdle] = useState(false)

  useEffect(() => {
    let cancelWait = () => {}

    const wait = () => {
      const settle = () => setIsIdle(true)

      // Safari has no idle callback.
      if (typeof window.requestIdleCallback === 'function') {
        const id = window.requestIdleCallback(settle, { timeout: MAX_WAIT_MS })
        cancelWait = () => window.cancelIdleCallback(id)
        return
      }

      const id = window.setTimeout(settle, 0)
      cancelWait = () => window.clearTimeout(id)
    }

    if (document.readyState === 'complete') {
      wait()
    } else {
      window.addEventListener('load', wait, { once: true })
    }

    return () => {
      window.removeEventListener('load', wait)
      cancelWait()
    }
  }, [])

  return isIdle
}
