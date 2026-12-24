import { clamp, createFrameLoop, fitCanvas, seededRandom, smoothstep } from '@utils/canvas'
import { getGutter } from '@utils/gutter'
import { trackPointer, type TitleOptions, type TitlePainter } from '@utils/pageTitle'
import { displayFont, type Theme } from '@utils/theme'

const DOT_COUNT = 1500
const TRAVEL_MS = 1300
const POINTER_REACH = 90
const FULL_CIRCLE = Math.PI * 2

// Finds where dots have to go to fill the word, on a grid just coarse enough to use them all.
const traceWord = (text: string, width: number, height: number, inset: number) => {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d', { willReadFrequently: true })

  canvas.width = width
  canvas.height = height

  if (!context) {
    return { points: [], radius: 0 }
  }

  let size = height * 0.86
  context.font = displayFont.paper(size)
  size = Math.min(size, (size * Math.max(0, width - inset * 2)) / context.measureText(text).width)
  context.font = displayFont.paper(size)
  context.fillText(text, inset - size * 0.04, height * 0.5 + size * 0.3)

  const { data } = context.getImageData(0, 0, width, height)
  let cell = size / 24
  let points: number[] = []

  while (cell > 0) {
    points = []

    for (let y = cell / 2; y < height; y += cell) {
      for (let x = cell / 2; x < width; x += cell) {
        if (data[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 128) {
          points.push(x, y)
        }
      }
    }

    if (points.length / 2 <= DOT_COUNT) {
      break
    }

    cell *= 1.04
  }

  return { points, radius: cell * 0.44 }
}

/** Spells page titles in printed dots. Going to another page sends the dots to the next word. */
export const createDotTitle = (
  { canvas, isCalm }: TitleOptions,
  getTheme: () => Theme,
): TitlePainter | null => {
  const context = canvas.getContext('2d')

  if (!context) {
    return null
  }

  const current = new Float32Array(DOT_COUNT * 2)
  const from = new Float32Array(DOT_COUNT * 2)
  const to = new Float32Array(DOT_COUNT * 2)
  let word = ''
  let width = 0
  let height = 0
  let radius = 0
  let startedAt = 0
  let hasDots = false

  const draw = (now: number) => {
    startedAt ||= now

    const progress = isCalm ? 1 : clamp((now - startedAt) / TRAVEL_MS)
    const layers = [new Path2D(), new Path2D(), new Path2D()]

    for (let dot = 0; dot < DOT_COUNT; dot += 1) {
      const travel = smoothstep(clamp(progress * 1.5 - seededRandom(dot) * 0.5))
      const detour = Math.sin(travel * Math.PI) * (seededRandom(dot + 9) - 0.5) * height * 0.9
      let x = from[dot * 2] + (to[dot * 2] - from[dot * 2]) * travel
      let y = from[dot * 2 + 1] + (to[dot * 2 + 1] - from[dot * 2 + 1]) * travel + detour
      let size = radius

      current[dot * 2] = x
      current[dot * 2 + 1] = y

      const offsetX = x - pointer.x
      const offsetY = y - pointer.y
      const distance = offsetX * offsetX + offsetY * offsetY

      if (distance < POINTER_REACH * POINTER_REACH) {
        const push = Math.exp(-distance / 2200)
        x += offsetX * push * 0.45
        y += offsetY * push * 0.45
        size *= 1 - push * 0.3
      }

      // The colour comes from where the dot lives, so dots that share a spot always agree.
      const tint = seededRandom(to[dot * 2] * 3 + to[dot * 2 + 1])
      const layer = layers[tint > 0.95 ? 2 : tint > 0.86 ? 1 : 0]
      layer.moveTo(x + size, y)
      layer.arc(x, y, size, 0, FULL_CIRCLE)
    }

    const inks = getTheme().inks
    context.clearRect(0, 0, width, height)
    ;[inks.ink, inks.accent, inks.light].forEach((ink, index) => {
      context.fillStyle = ink
      context.fill(layers[index])
    })

    return progress < 1 || pointer.isOver
  }

  const loop = createFrameLoop(canvas, draw)
  const { pointer, stop } = trackPointer(canvas, loop.wake)

  const spell = (text: string) => {
    word = text

    if (!canvas.clientWidth) {
      return
    }

    ;({ width, height } = fitCanvas(canvas, context))
    const traced = traceWord(text, width, height, getGutter())
    const spots = traced.points.length / 2

    radius = traced.radius

    for (let dot = 0; dot < DOT_COUNT; dot += 1) {
      const spot = Math.floor((dot * spots) / DOT_COUNT) * 2

      if (!hasDots) {
        current[dot * 2] = seededRandom(dot) * width
        current[dot * 2 + 1] = seededRandom(dot + 5) * height * 2 - height / 2
      }

      from[dot * 2] = current[dot * 2]
      from[dot * 2 + 1] = current[dot * 2 + 1]
      to[dot * 2] = traced.points[spot] ?? 0
      to[dot * 2 + 1] = traced.points[spot + 1] ?? 0
    }

    hasDots = true
    startedAt = 0
    loop.wake()
  }

  return {
    spell,
    refresh: () => (canvas.clientWidth === width ? loop.wake() : spell(word)),
    destroy: () => {
      stop()
      loop.stop()
    },
  }
}
