import { countRows } from '@utils/countRows'
import { canAnimate } from '@utils/media'
import { type RefObject, useEffect, useRef, useState } from 'react'

type ReadStatus = 'idle' | 'reading' | 'done' | 'blocked'

// Long enough for the page to show that it started, and for the last frame to be measured.
const SETTLE_MS = 200

const wait = (milliseconds: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, milliseconds)
  })

const countInBackground = () =>
  new Promise<number>((resolve, reject) => {
    const worker = new Worker(new URL('../../utils/countRows.worker.ts', import.meta.url), {
      type: 'module',
    })

    worker.onmessage = (event: MessageEvent<number>) => {
      resolve(event.data)
      worker.terminate()
    }
    worker.onerror = () => {
      reject(new Error('The background thread did not start'))
      worker.terminate()
    }
  })

// Rolls a ball and times the longest gap between two frames while files are being read.
export const useFreezeMeter = (ballRef: RefObject<HTMLElement | null>) => {
  const [longestFreeze, setLongestFreeze] = useState(0)
  const [rowCount, setRowCount] = useState(0)
  const [status, setStatus] = useState<ReadStatus>('idle')
  const isMeasuring = useRef(false)

  useEffect(() => {
    const ball = ballRef.current
    const track = ball?.parentElement

    if (!ball || !track) {
      return
    }

    const isCalm = !canAnimate()
    let rafId = 0
    let lastNow = 0
    let isVisible = true

    const draw = (now: number) => {
      const gap = Math.round(now - (lastNow || now))
      const position = isCalm ? 0.5 : 0.5 - 0.5 * Math.cos(now / 520)

      lastNow = now
      ball.style.transform = `translateX(${position * (track.clientWidth - ball.clientWidth)}px)`

      if (isMeasuring.current) {
        setLongestFreeze((longest) => Math.max(longest, gap))
      }

      if (isVisible) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = Boolean(entry?.isIntersecting)
      if (isVisible && !rafId) {
        lastNow = 0
        rafId = window.requestAnimationFrame(draw)
      } else if (!isVisible && rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    })

    observer.observe(track)
    rafId = window.requestAnimationFrame(draw)

    return () => {
      observer.disconnect()
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [ballRef])

  const read = async (place: 'page' | 'background') => {
    setLongestFreeze(0)
    setStatus('reading')
    await wait(SETTLE_MS)
    isMeasuring.current = true

    try {
      setRowCount(place === 'page' ? countRows() : await countInBackground())
      await wait(SETTLE_MS)
      setStatus('done')
    } catch {
      setStatus('blocked')
    } finally {
      isMeasuring.current = false
    }
  }

  return { longestFreeze, rowCount, status, read }
}
