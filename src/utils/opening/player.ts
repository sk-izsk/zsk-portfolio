import { createFrameLoop } from '@utils/canvas'
import { clearOpeningState, setOpeningState } from '@utils/opening/gate'

const MAX_FRAME_SECONDS = 0.1

interface OpeningFrame {
  context: CanvasRenderingContext2D
  elapsed: number
  delta: number
  now: number
}

interface PlayOpeningOptions {
  canvas: HTMLCanvasElement
  sizeSource: HTMLElement
  measure: (context: CanvasRenderingContext2D) => void
  draw: (frame: OpeningFrame) => boolean
  onCleanup?: () => void
  onFinished?: () => void
}

/** The shared timing, skipping, failure handling and clean-up of both Home openings. */
export const playOpening = ({
  canvas,
  sizeSource,
  measure,
  draw,
  onCleanup,
  onFinished,
}: PlayOpeningOptions) => {
  const listeners = new AbortController()
  const context = canvas.getContext('2d')
  let loop: ReturnType<typeof createFrameLoop> | undefined
  let isOver = false
  let measuredWidth = -1
  let measuredHeight = -1
  let elapsed = 0
  let lastTime = performance.now()

  const stop = () => {
    isOver = true
    listeners.abort()
    loop?.stop()
    onCleanup?.()
    clearOpeningState()
  }

  const destroy = () => {
    if (!isOver) {
      stop()
    }
  }

  const finish = () => {
    if (isOver) {
      return
    }

    try {
      // The scene draws first, so there is no empty frame between the two.
      onFinished?.()
    } catch {
      // The page still has to show if uncovering it fails.
    }

    stop()
  }

  // Returns whether the opening goes on. Whatever goes wrong, the page shows.
  const paint = (now: number) => {
    const delta = Math.min(MAX_FRAME_SECONDS, Math.max(0, (now - lastTime) / 1000))

    lastTime = now
    elapsed += delta

    try {
      if (!context) {
        throw new Error('No drawing context for the opening')
      }

      if (sizeSource.clientWidth !== measuredWidth || sizeSource.clientHeight !== measuredHeight) {
        measure(context)
        measuredWidth = sizeSource.clientWidth
        measuredHeight = sizeSource.clientHeight
      }

      if (!draw({ context, elapsed, delta, now })) {
        return true
      }
    } catch {
      // Falls through to the finished page.
    }

    finish()

    return false
  }

  if (paint(lastTime)) {
    const options = { passive: true, signal: listeners.signal }

    window.addEventListener('click', finish, { ...options, capture: true })
    window.addEventListener('keydown', finish, options)
    window.addEventListener('wheel', finish, options)
    window.addEventListener('scroll', finish, options)
    setOpeningState('play')
    lastTime = performance.now()
    loop = createFrameLoop(canvas, paint)
    loop.wake()
  }

  return { destroy }
}
