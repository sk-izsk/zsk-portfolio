import { createFrameLoop } from '@utils/canvas'
import { clearOpeningState, setOpeningState } from '@utils/openingGate'

const MAX_FRAME_SECONDS = 0.1

export interface OpeningFrame {
  context: CanvasRenderingContext2D
  elapsed: number
  delta: number
  now: number
}

interface PlayOpeningOptions {
  layer: HTMLElement
  canvas: HTMLCanvasElement
  sizeSource: HTMLElement
  measure: (context: CanvasRenderingContext2D) => void
  draw: (frame: OpeningFrame) => boolean
  onCleanup?: () => void
  onFinished?: () => void
}

/** The shared timing, skipping, failure handling and clean-up of both Home openings. */
export const playOpening = (options: PlayOpeningOptions) => {
  const { layer, canvas, sizeSource, measure, draw, onCleanup, onFinished } = options
  let controller: AbortController | null = null
  let finished = false
  let loop: ReturnType<typeof createFrameLoop> | undefined
  let context: CanvasRenderingContext2D | null = null
  let lastWidth = -1
  let lastHeight = -1
  let elapsed = 0
  let lastTime = 0

  const cleanup = (withFinished: boolean) => {
    if (finished) {
      return
    }

    finished = true
    controller?.abort()
    loop?.stop()

    try {
      onCleanup?.()
    } catch {
      // The page still has to show if clearing the opening fails.
    }

    if (withFinished) {
      try {
        onFinished?.()
      } catch {
        // The page still has to show if uncovering it fails.
      }
    }

    clearOpeningState()
  }

  const finish = () => cleanup(true)
  const destroy = () => cleanup(false)

  const paint = (delta: number, now: number) => {
    try {
      if (!context) {
        throw new Error('No drawing context for the opening')
      }

      if (sizeSource.clientWidth !== lastWidth || sizeSource.clientHeight !== lastHeight) {
        measure(context)
        lastWidth = sizeSource.clientWidth
        lastHeight = sizeSource.clientHeight
      }

      if (draw({ context, elapsed, delta, now })) {
        finish()
        return false
      }
    } catch {
      finish()
      return false
    }

    return true
  }

  const frame = (now: number) => {
    if (finished) {
      return false
    }

    const delta = Math.min(MAX_FRAME_SECONDS, Math.max(0, (now - lastTime) / 1000))
    lastTime = now
    elapsed += delta

    return paint(delta, now)
  }

  const skip = () => {
    finish()
  }

  const addListeners = () => {
    if (!controller) {
      throw new Error('No listener controller for the opening')
    }

    const { signal } = controller

    window.addEventListener('click', skip, { capture: true, passive: true, signal })
    window.addEventListener('keydown', skip, { passive: true, signal })
    window.addEventListener('wheel', skip, { passive: true, signal })
    window.addEventListener('scroll', skip, { passive: true, signal })
    layer.addEventListener('click', skip, { passive: true, signal })
  }

  try {
    controller = new AbortController()
    context = canvas.getContext('2d')

    if (!context) {
      throw new Error('No drawing context for the opening')
    }

    if (!paint(0, performance.now()) || finished) {
      return { destroy }
    }

    addListeners()
    setOpeningState('play')
    lastTime = performance.now()
    loop = createFrameLoop(canvas, frame)
    loop.wake()
  } catch {
    finish()
  }

  return { destroy }
}
