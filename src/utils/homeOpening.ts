import {
  clamp,
  createFrameLoop,
  easeInOut,
  fitCanvas,
  seededRandom,
  smoothstep,
} from '@utils/canvas'
import { createDotPen, type DotBatch } from '@utils/dotPen'
import { dayLevels, lastDay } from '@utils/homeDays'
import {
  drawOpeningName,
  getHeadlineName,
  type OpeningNameStyle,
  traceOpeningName,
} from '@utils/openingName'
import type { OpeningColours } from '@utils/openingShapes'
import { getOpeningColours, spiral } from '@utils/openingShapes'
import { clearOpeningState, setOpeningState } from '@utils/openingGate'
import { getOpeningMoment } from '@utils/openingTimeline'
import { isPhone } from '@utils/media'
import { MARK_SIZE } from '@utils/homeShapes'
import type { Theme } from '@utils/theme'

const TAU = Math.PI * 2
const COUNT_DAYS = dayLevels.length
const MAX_FRAME_SECONDS = 0.1

const out = (progress: number) => 1 - (1 - progress) ** 3
const mix = (from: number, to: number, progress: number) => from + (to - from) * progress

interface PlayHomeOpeningOptions {
  layer: HTMLElement
  canvas: HTMLCanvasElement
  count: HTMLElement
  title: HTMLElement | null
  name: string
  homeCanvas: HTMLCanvasElement
  theme: Theme
  formatNumber: (value: number) => string
  getRestingMarks: () => Float32Array | null
  onFinished: () => void
}

interface Mark {
  x: number
  y: number
  r: number
  ink: number
}

export const playHomeOpening = (options: PlayHomeOpeningOptions) => {
  const {
    layer,
    canvas,
    count,
    title,
    name,
    homeCanvas,
    theme,
    formatNumber,
    getRestingMarks,
    onFinished,
  } = options
  let controller: AbortController | null = null
  let finished = false
  let loop: ReturnType<typeof createFrameLoop> | undefined
  let context: CanvasRenderingContext2D | null = null
  let pen: ReturnType<typeof createDotPen> | null = null
  let colours: OpeningColours | null = null
  let style: OpeningNameStyle | null = null
  let face: Mark[] = []
  let word: Array<{ x: number; y: number; r: number }> = []
  let big: { size: number; x: number; y: number } | null = null
  let nameBox: { x: number; y: number; size: number } | null = null
  let width = 0
  let height = 0
  let ratio = 1
  let lastWidth = -1
  let lastHeight = -1
  let isSmall = false
  let elapsed = 0
  let lastTime = 0

  const removeListeners = () => {
    controller?.abort()
  }

  const cleanup = (withFinished: boolean) => {
    if (finished) {
      return
    }

    finished = true
    removeListeners()
    loop?.stop()
    count.textContent = ''

    if (withFinished) {
      try {
        onFinished()
      } catch {
        // The page still has to show if uncovering it fails.
      }
    }

    clearOpeningState()
  }

  const finish = () => cleanup(true)
  const destroy = () => cleanup(false)

  const measure = () => {
    if (!context) {
      throw new Error('No drawing context for the opening')
    }

    const size = fitCanvas(canvas, context)

    width = size.width
    height = size.height

    if (!width || !height) {
      throw new Error('The opening has no size')
    }

    ratio = canvas.width / width
    isSmall = isPhone()

    const marks = getRestingMarks()

    if (!marks || marks.length < COUNT_DAYS * MARK_SIZE) {
      throw new Error('The portrait is not ready')
    }

    const homeBox = homeCanvas.getBoundingClientRect()

    face = Array.from({ length: COUNT_DAYS }, (_, day) => {
      const at = day * MARK_SIZE

      return {
        x: marks[at] + homeBox.left,
        y: marks[at + 1] + homeBox.top,
        r: marks[at + 3],
        ink: Math.round(marks[at + 4]),
      }
    })

    const headline = getHeadlineName(title, name)

    if (!headline) {
      throw new Error('The headline is not ready')
    }

    style = headline.style
    nameBox = { x: headline.x, y: headline.y, size: headline.style.size }

    const trace = traceOpeningName({
      name,
      style,
      width,
      height,
      isPhone: isSmall,
      count: COUNT_DAYS,
    })

    if (!trace) {
      throw new Error('The name could not be traced')
    }

    big = trace.big
    word = trace.word
    colours = getOpeningColours(theme)
    pen = createDotPen(context, width, height, ratio)
  }

  const paint = () => {
    try {
      if (!context) {
        throw new Error('No drawing context for the opening')
      }

      if (canvas.clientWidth !== lastWidth || canvas.clientHeight !== lastHeight) {
        measure()
        lastWidth = canvas.clientWidth
        lastHeight = canvas.clientHeight
      }

      drawOpening()
    } catch {
      finish()
      return false
    }

    if (getOpeningMoment(elapsed).isDone) {
      finish()
      return false
    }

    return true
  }

  const drawOpening = () => {
    const dotPen = pen

    if (!context || !dotPen || !colours || !style || !big || !nameBox) {
      throw new Error('The opening is not measured')
    }

    const g = context
    const W = width
    const H = height
    const moment = getOpeningMoment(elapsed)
    const { t, load, squeeze, flood, grow, spell, print, solid, fly, shrink, reveal } = moment

    count.textContent = t < 1.4 ? formatNumber(Math.round(load * (lastDay + 1))) : ''

    const R = Math.min(W, H) * 0.15
    const cx = W / 2
    const cy = H / 2
    const far = Math.hypot(cx, cy)
    const front = mix(-60, W + 320, print)
    const fromRight = (x: number) => W - x
    const flushOrder = [
      colours.printed[1],
      colours.printed[3],
      colours.printed[0],
      colours.printed[2],
    ]

    const ground = (colour: string) => {
      g.globalAlpha = 1
      g.fillStyle = colour
      g.fillRect(0, 0, W, H)
    }

    const halftone = (
      colour: string,
      reach: number,
      band: number,
      distance: (x: number, y: number) => number,
    ) => {
      const G = 16
      const batch: DotBatch = {}

      for (let row = 0; row * G <= H + G; row += 1) {
        for (let x = (row % 2) * 8; x <= W + G; x += G) {
          const y = row * G
          const radius = G * 0.74 * smoothstep(clamp((reach - distance(x, y)) / band))

          dotPen.dot(batch, colour, x, y, radius)
        }
      }

      dotPen.flush(batch, flushOrder)
    }

    if (reveal > 0) {
      g.clearRect(0, 0, W, H)
      g.globalAlpha = 1 - reveal
      g.fillStyle = colours.ground
      g.fillRect(0, 0, W, H)
      g.globalAlpha = 1
    } else {
      ground(colours.ground)
    }

    if (t < 1.42) {
      const ring = R * (1 - squeeze * 0.94)
      const batch: DotBatch = {}

      g.strokeStyle = colours.text
      g.lineWidth = 1
      g.globalAlpha = 0.4
      g.beginPath()
      g.arc(cx, cy, ring, 0, TAU)
      g.stroke()
      g.globalAlpha = 1
      g.lineWidth = 4 + squeeze * 10
      g.beginPath()
      g.arc(cx, cy, ring, -Math.PI / 2, -Math.PI / 2 - TAU * load, true)
      g.stroke()

      for (let day = 0; day < 90; day += 1) {
        const at = day / 90

        if (load < at) {
          continue
        }

        const age = clamp((load - at) * 5)
        const angle = -Math.PI / 2 - TAU * at
        const orbit = ring + (seededRandom(day) - 0.3) * 70 * out(age)

        dotPen.dot(
          batch,
          colours.text,
          cx + Math.cos(angle) * orbit,
          cy + Math.sin(angle) * orbit,
          3.4 * seededRandom(day + 2) * (1 - age),
        )
      }

      const head = -Math.PI / 2 - TAU * load

      dotPen.dot(
        batch,
        colours.ring,
        cx + Math.cos(head) * ring,
        cy + Math.sin(head) * ring,
        11 + squeeze * 12,
      )
      dotPen.flush(batch, flushOrder)
    }

    if (t >= 1.85 && print < 1) {
      ground(colours.night)
    } else if (t > 1.38 && print < 1) {
      halftone(colours.night, flood * (far + 240), 240, (x, y) => Math.hypot(x - cx, y - cy))
    }

    if (print === 1) {
      if (reveal <= 0) {
        ground(colours.ground)
      }
    } else if (print > 0) {
      halftone(colours.ground, front, 300, fromRight)
    }

    if (t > 1.45) {
      const batch: DotBatch = {}

      for (let day = 0; day < COUNT_DAYS; day += 1) {
        const level = dayLevels[day]
        const orbit = spiral(day, t - 1.45, grow, W, H)
        const target = word[day]
        const mark = face[day]
        const spellProgress = easeInOut(clamp(spell * 1.5 - seededRandom(day) * 0.5))
        const flight = easeInOut(clamp(fly * 1.5 - seededRandom(day + 3) * 0.5))
        let x = mix(orbit.x, target.x, spellProgress)
        let y = mix(orbit.y, target.y, spellProgress)
        let radius = mix(
          (level > 2 ? 3.6 : level ? 2.7 : 1.7) * orbit.s * (isSmall ? 0.7 : 1),
          target.r,
          spellProgress,
        )

        if (flight === 1) {
          x = mark.x
          y = mark.y
          radius = mark.r
        } else {
          const up = Math.sin(flight * Math.PI)

          x = mix(x, mark.x, flight) + up * (seededRandom(day + 8) - 0.5) * 220
          y = mix(y, mark.y, flight) + up * (seededRandom(day + 9) - 0.6) * 260
          radius = mix(radius, mark.r, flight) * (1 + up * 0.7)
        }

        const printed = front - 150 > W - x
        const nightInk = level > 2 ? colours.busy : level ? colours.active : colours.quiet

        if (spellProgress < 0.6 && !printed) {
          for (let trail = 1; trail < 4; trail += 1) {
            const earlier = spiral(day, t - 1.45 - trail * 0.035, grow, W, H)

            dotPen.dot(
              batch,
              nightInk,
              mix(earlier.x, target.x, spellProgress),
              mix(earlier.y, target.y, spellProgress),
              radius * (1 - trail * 0.24) * (1 - spellProgress / 0.6),
            )
          }
        }

        const ink = Math.min(colours.printed.length - 1, Math.max(0, mark.ink))
        const colour = printed ? (flight > 0.35 ? colours.printed[ink] : colours.text) : nightInk

        dotPen.dot(batch, colour, x, y, radius)
      }

      dotPen.flush(batch, flushOrder)

      if (solid > 0) {
        const shrinkProgress = shrink
        const drawSize =
          shrinkProgress === 1 ? nameBox.size : mix(big.size, nameBox.size, shrinkProgress)
        const drawX = shrinkProgress === 1 ? nameBox.x : mix(big.x, nameBox.x, shrinkProgress)
        const drawY = shrinkProgress === 1 ? nameBox.y : mix(big.y, nameBox.y, shrinkProgress)

        g.save()
        g.beginPath()
        g.rect(W - front + 190, 0, W * 2, H)
        g.clip()
        g.fillStyle = colours.text
        drawOpeningName(g, name, drawX, drawY, style, drawSize)
        g.restore()
      }
    }
  }

  const frame = (now: number) => {
    if (finished) {
      return false
    }

    const delta = Math.min(MAX_FRAME_SECONDS, Math.max(0, (now - lastTime) / 1000))

    lastTime = now
    elapsed += delta

    return paint()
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

    if (!paint() || finished) {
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
