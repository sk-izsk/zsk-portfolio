import { clamp, fitCanvas, smoothstep } from '@utils/canvas'
import type { GeniePoint } from '@utils/genie'
import { showLayer } from '@utils/genieLayer'

const OPEN_MS = 700
const CLOSE_MS = 520
const DOT_GAP = 16
// Just large enough for neighbours to close the gaps between them.
const FULL_RADIUS = DOT_GAP * 0.7
// How far the nearest dots are ahead of the farthest ones.
const SPREAD = 1.1
// The dots have filled the window by now. The rest of the time they give way to the text.
const FILLED_AT = 0.8

/** The size of one dot. `distance` goes from 0 at the place clicked to 1 at the far corner. */
export const getDotRadius = (progress: number, distance: number) =>
  FULL_RADIUS * smoothstep(clamp(clamp(progress / FILLED_AT) * (1 + SPREAD) - distance * SPREAD))

/**
 * Prints a window in dots that grow from a point on the screen, and takes it apart the same way.
 * Returns a function that stops it early.
 */
export const playInkDots = (
  panel: HTMLElement,
  origin: GeniePoint,
  isOpening: boolean,
  onFinished: () => void,
) => {
  const box = panel.getBoundingClientRect()
  const canvas = document.createElement('canvas')
  canvas.style.cssText = `position:absolute;left:${box.left}px;top:${box.top}px;width:${box.width}px;height:${box.height}px`
  const layer = showLayer(canvas)
  const context = canvas.getContext('2d')!
  const { width, height } = fitCanvas(canvas, context)
  const x = origin.x - box.left
  const y = origin.y - box.top
  const farthest = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  const startedAt = performance.now()
  let frameId = 0

  context.fillStyle = getComputedStyle(panel).backgroundColor

  const draw = (progress: number) => {
    context.clearRect(0, 0, width, height)
    context.beginPath()

    for (let row = 0; row * DOT_GAP <= height + DOT_GAP; row += 1) {
      const dotY = row * DOT_GAP

      for (let dotX = (row % 2) * (DOT_GAP / 2); dotX <= width + DOT_GAP; dotX += DOT_GAP) {
        const radius = getDotRadius(progress, Math.hypot(dotX - x, dotY - y) / farthest)

        if (radius > 0.2) {
          context.moveTo(dotX + radius, dotY)
          context.arc(dotX, dotY, radius, 0, Math.PI * 2)
        }
      }
    }

    context.fill()
    panel.style.opacity = progress < FILLED_AT ? '0' : '1'
    canvas.style.opacity = String(clamp((1 - progress) / (1 - FILLED_AT)))
  }

  const stop = () => {
    cancelAnimationFrame(frameId)
    layer.remove()
    panel.style.opacity = ''
  }

  const step = (now: number) => {
    const progress = clamp((now - startedAt) / (isOpening ? OPEN_MS : CLOSE_MS))

    if (progress === 1) {
      stop()
      onFinished()
      return
    }

    draw(isOpening ? progress : 1 - progress)
    frameId = requestAnimationFrame(step)
  }

  step(startedAt)

  return stop
}
