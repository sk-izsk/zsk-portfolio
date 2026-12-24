import { useIsVisible } from '@hooks/useIsVisible'
import { type RefObject, useEffect, useState } from 'react'

export const SESSION_SECONDS = 15

const TICK_SECONDS = 0.1
// Moving the pointer all the time counts as one renewal now and then, not hundreds.
const RENEW_BELOW = SESSION_SECONDS - 1.5

// A session that renews while the visitor is active and runs out when they stop.
export const useSessionDemo = (ref: RefObject<Element | null>) => {
  const isVisible = useIsVisible(ref, 0.3)
  const [secondsLeft, setSecondsLeft] = useState(SESSION_SECONDS)
  const [renewals, setRenewals] = useState(0)
  const isSignedIn = secondsLeft > 0
  const canRenew = isVisible && isSignedIn && secondsLeft < RENEW_BELOW

  useEffect(() => {
    if (!isVisible || !isSignedIn) {
      return
    }

    const timer = window.setInterval(
      () => setSecondsLeft((seconds) => Math.max(0, seconds - TICK_SECONDS)),
      TICK_SECONDS * 1000,
    )

    return () => window.clearInterval(timer)
  }, [isVisible, isSignedIn])

  useEffect(() => {
    if (!canRenew) {
      return
    }

    const events = ['pointermove', 'pointerdown', 'keydown'] as const
    const renew = () => {
      setSecondsLeft(SESSION_SECONDS)
      setRenewals((count) => count + 1)
    }

    events.forEach((event) => window.addEventListener(event, renew, { passive: true, once: true }))

    return () => events.forEach((event) => window.removeEventListener(event, renew))
  }, [canRenew])

  return { secondsLeft, renewals, signIn: () => setSecondsLeft(SESSION_SECONDS) }
}
