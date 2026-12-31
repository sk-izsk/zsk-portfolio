import { clamp, createFrameLoop, easeInOut, fitCanvas, seededRandom } from '@utils/canvas'
import { createFluid } from '@utils/fluid'
import {
  createHomeCloth,
  darken,
  getThreadWidth,
  isQuietStitch,
  QUIET_INKS,
} from '@utils/homeCloth'
import { dayLevels, lastDay } from '@utils/homeDays'
import {
  EYE_DISTANCE,
  getHomeCenter,
  type HomeLabel,
  type HomeLayout,
  layoutHome,
  MARK_INKS,
  MARK_SIZE,
  projectShape,
} from '@utils/homeShapes'
import { isPhone } from '@utils/media'
import type { Theme } from '@utils/theme'

export const HOME_STEPS = 4

const LAST_STEP = HOME_STEPS - 1
const INTRO_MS = 2300
const FULL_CIRCLE = Math.PI * 2
// Bigger things on top, so the light marks of the face stay visible: light, extra, ink, hot.
const PAPER_LAYERS = [1, 3, 0, 2]

// Until someone scrolls, a few marks break away now and then to show that they move.
const HINT_DELAY_MS = 4500
const HINT_EVERY_MS = 5000
const HINT_MS = 1700

interface HomeSceneOptions {
  canvas: HTMLCanvasElement
  // The tall element the picture stays pinned in. How far it has scrolled is the progress.
  track: HTMLElement
  theme: Theme
  isCalm: boolean
  isCovered?: boolean
  lastWord: string
  jobNames: Parameters<typeof layoutHome>[0]['jobNames']
  // The step whose text shows, or null while the marks are on their way.
  onStep: (step: number | null) => void
  onLabels: (labels: HomeLabel[]) => void
  // The day under the pointer, or null.
  onPoint: (point: { day: number; x: number; y: number } | null) => void
}

/** Draws every day since 2018 and moves the days from one picture to the next with the scroll. */
export const createHomeScene = (options: HomeSceneOptions) => {
  const { canvas, track, isCalm } = options
  const context = canvas.getContext('2d')

  if (!context) {
    return null
  }

  let { theme } = options
  const { look } = theme
  const isFabric = look === 'fabric'
  const count = dayLevels.length
  let inks = MARK_INKS.map((name) => theme.inks[name])
  let shadows = inks.map(darken)
  const xs = new Float32Array(count)
  const ys = new Float32Array(count)
  const offsetX = new Float32Array(count)
  const offsetY = new Float32Array(count)
  const pointer = { x: 0, y: 0, isOver: false }
  const lean = { x: 0, y: 0 }
  let covered = Boolean(options.isCovered)
  const skipsIntro = Boolean(options.isCovered)

  let width = 0
  let height = 0
  let isSmall = false
  let layout: HomeLayout | undefined
  let cloth: ReturnType<typeof createHomeCloth> | undefined
  let fluid: ReturnType<typeof createFluid> | undefined
  let fluidEnergy = 0
  let fluidActive = false
  let fluidIsClear = false
  let isSettling = false
  let latestIntro = 0
  let latestFrom = 0
  let latestRaw = 0
  let shown = 0
  let bornAt = 0
  let lastNow = 0
  let hasScrolled = false
  let step: number | null | undefined
  let pointedDay = -1
  let pointedX = 0
  let pointedY = 0

  const measure = () => {
    if (!canvas.clientWidth) {
      return
    }

    ;({ width, height } = fitCanvas(canvas, context))
    isSmall = isPhone()
    layout = layoutHome({
      ...options,
      look,
      isDark: theme.isDark,
      width,
      height,
      isPhone: isSmall,
    })
    options.onLabels(layout.labels)

    if (isFabric) {
      cloth = createHomeCloth({
        context,
        width,
        height,
        cell: layout.cells[0],
        origin: layout.origin,
        inks,
        isDark: theme.isDark,
        isPhone: isSmall,
        isCalm,
      })
    } else if (!isCalm) {
      fluid = createFluid(width, height, isSmall)
      offsetX.fill(0)
      offsetY.fill(0)
      fluidEnergy = 0
      fluidActive = false
      fluidIsClear = false
    }
  }

  const ensureMeasured = () => {
    if (!canvas.clientWidth || !canvas.clientHeight) {
      return false
    }

    if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
      measure()
    }

    return Boolean(layout)
  }

  const getRestingMarks = () => {
    if (!ensureMeasured() || !layout) {
      return null
    }

    return projectShape(layout.shapes[0], getHomeCenter(width, height, isSmall))
  }

  const getRestingGrid = () => {
    if (!ensureMeasured() || !layout) {
      return null
    }

    return { cell: layout.cells[0], origin: layout.origin }
  }

  const getProgress = () => {
    const box = track.getBoundingClientRect()
    const start = parseFloat(getComputedStyle(canvas.parentElement ?? canvas).top) || 0

    return clamp((start - box.top) / Math.max(1, box.height - height)) * LAST_STEP
  }

  const getHint = (now: number) => {
    const sinceHint = (now - bornAt - HINT_DELAY_MS) % HINT_EVERY_MS
    const isHinting = !isCalm && !hasScrolled && sinceHint > 0 && sinceHint < HINT_MS

    return isHinting ? 0.4 * Math.sin((Math.PI * sinceHint) / HINT_MS) : 0
  }

  const report = (progress: number, raw: number) => {
    const nearest = Math.round(shown)
    const isSettled = progress < 0.01 || raw < 0.25 || raw > 0.8
    const nextStep = isSettled ? nearest : null

    if (nextStep !== step) {
      step = nextStep
      options.onStep(nextStep)
    }
  }

  const findPointedDay = () => {
    const reach = Math.round(shown) === 1 ? 14 : 9
    let nearest = reach * reach
    let found = -1

    for (let day = 0; day <= lastDay; day += 1) {
      const distance = (xs[day] - pointer.x) ** 2 + (ys[day] - pointer.y) ** 2

      if (distance < nearest) {
        nearest = distance
        found = day
      }
    }

    return found
  }

  const point = (isResting: boolean) => {
    const day = pointer.isOver && isResting ? findPointedDay() : -1

    if (day !== pointedDay) {
      pointedDay = day

      if (day >= 0) {
        pointedX = xs[day]
        pointedY = ys[day]
      }

      options.onPoint(day < 0 ? null : { day, x: xs[day], y: ys[day] })
    } else if (day >= 0 && (xs[day] - pointedX) ** 2 + (ys[day] - pointedY) ** 2 > 1) {
      pointedX = xs[day]
      pointedY = ys[day]
      options.onPoint({ day, x: xs[day], y: ys[day] })
    }

    if (day >= 0) {
      context.strokeStyle = theme.inks.hot
      context.lineWidth = 2.5
      context.beginPath()
      context.arc(xs[day], ys[day], 9, 0, FULL_CIRCLE)
      context.stroke()
    }
  }

  const draw = (now: number) => {
    if (covered) {
      return false
    }

    if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
      measure()
    }

    if (!layout) {
      return true
    }

    bornAt ||= now

    const elapsed = lastNow ? clamp((now - lastNow) / 1000, 0, 0.034) : 0
    const steps = clamp((now - (lastNow || now)) / (1000 / 60), 0, 3)
    // Without motion the finished pictures follow each other directly.
    const progress = isCalm ? Math.round(getProgress()) : getProgress()
    const hint = getHint(now)
    const intro = isCalm || skipsIntro ? 1 : clamp((now - bornAt) / INTRO_MS)

    lastNow = now
    hasScrolled ||= progress > 0.05
    shown = isCalm ? progress : shown + (progress + hint - shown) * (1 - 0.88 ** steps)

    if (!hint && Math.abs(progress - shown) < 0.0004) {
      shown = progress
    }

    const canLean = !isCalm && !isFabric && pointer.isOver
    const targetLeanX = canLean ? pointer.x / width - 0.5 : 0
    const targetLeanY = canLean ? pointer.y / height - 0.5 : 0
    const leanStep = 1 - 0.93 ** steps

    lean.x += (targetLeanX - lean.x) * leanStep
    lean.y += (targetLeanY - lean.y) * leanStep

    const leanDistance = Math.abs(targetLeanX - lean.x) + Math.abs(targetLeanY - lean.y)

    if (leanDistance < 0.001) {
      lean.x = targetLeanX
      lean.y = targetLeanY
    }

    const from = Math.min(LAST_STEP - 1, Math.floor(shown))
    const raw = clamp((shown - from - 0.22) / 0.56)
    const before = layout.shapes[from]
    const after = layout.shapes[from + 1]
    const threads = layout.cells.map(getThreadWidth)
    const nearestThread = threads[Math.round(shown)]
    const { x: centerX, y: centerY } = getHomeCenter(width, height, isSmall)
    const yaw = lean.x * 0.5
    const tilt = lean.y * 0.35
    const over = inks.map(() => new Path2D())
    const under = inks.map(() => new Path2D())
    const quiet = new Path2D()

    latestIntro = intro
    latestFrom = from
    latestRaw = raw

    if (fluid) {
      if (from > 0) {
        if (!fluidIsClear) {
          fluid.clear()
          offsetX.fill(0)
          offsetY.fill(0)
          fluidEnergy = 0
          fluidActive = false
          fluidIsClear = true
        }
      } else {
        fluidIsClear = false

        if (fluidActive) {
          fluid.flow(elapsed, 1.4)
        }
      }
    }

    report(progress, raw)
    context.clearRect(0, 0, width, height)
    cloth?.move(now, Math.round(steps))
    cloth?.drawGround()

    let mostOffset = 0

    for (let day = 0; day < count; day += 1) {
      const at = day * MARK_SIZE
      const travel = easeInOut(clamp(raw * 1.45 - seededRandom(day) * 0.45))
      // Highest halfway between two pictures.
      const flight = Math.sin(travel * Math.PI)
      let x = before[at] + (after[at] - before[at]) * travel - centerX
      let y = before[at + 1] + (after[at + 1] - before[at + 1]) * travel - centerY
      let depth =
        before[at + 2] +
        (after[at + 2] - before[at + 2]) * travel +
        flight * (seededRandom(day + 9) - 0.35) * 620
      let radius = before[at + 3] + (after[at + 3] - before[at + 3]) * travel

      if (intro < 1 && isFabric) {
        // Sewn row by row.
        radius *= easeInOut(clamp((intro * 1.12 * count - day) / 260))
      } else if (intro < 1) {
        const scatter = 1 - easeInOut(clamp(intro * 1.6 - seededRandom(day + 3) * 0.6))
        x += (seededRandom(day) - 0.5) * width * 1.4 * scatter
        y += (seededRandom(day + 5) - 0.5) * height * 1.4 * scatter
        depth += scatter * (seededRandom(day + 7) * 900 - 200)
      }

      const turnedDepth = depth - x * yaw * 0.6 - y * tilt * 0.6
      const zoom = EYE_DISTANCE / (EYE_DISTANCE - Math.min(turnedDepth, 900))
      let screenX = centerX + (x + depth * yaw) * zoom
      let screenY = centerY + (y + depth * tilt) * zoom

      if (cloth) {
        const spot = cloth.getSpot(screenX, screenY)
        screenX += cloth.slidesX[spot] * (1 - flight)
        screenY += cloth.slidesY[spot] * (1 - flight)
      }

      if (fluid && from === 0 && fluidActive) {
        const velocity = fluid.read(screenX + offsetX[day], screenY + offsetY[day])
        const decay = Math.exp(-3.2 * elapsed)

        offsetX[day] = offsetX[day] * decay + velocity.x * fluid.cell * elapsed
        offsetY[day] = offsetY[day] * decay + velocity.y * fluid.cell * elapsed

        const magnitude = Math.abs(offsetX[day]) + Math.abs(offsetY[day])

        if (magnitude > mostOffset) {
          mostOffset = magnitude
        }

        const fade = 1 - travel

        screenX += offsetX[day] * fade
        screenY += offsetY[day] * fade
      }

      xs[day] = screenX
      ys[day] = screenY
      radius *= zoom

      if (radius < 0.15) {
        continue
      }

      const ink = travel < 0.5 ? before[at + 4] : after[at + 4]

      if (!cloth) {
        over[ink].moveTo(screenX + radius, screenY)
        over[ink].arc(screenX, screenY, radius, 0, FULL_CIRCLE)
      } else if (isQuietStitch(radius, nearestThread)) {
        // Too small for a cross: a quiet day is one short stitch.
        if (radius > 0.4) {
          quiet.rect(screenX - radius, screenY - radius, radius * 2, radius * 2)
        }
      } else if (flight < 0.001) {
        cloth.stampStitch(ink, screenX, screenY, radius)
      } else {
        // In the air a stitch folds into one loose thread. It opens into a cross when it lands.
        const spin = flight * (seededRandom(day + 2) - 0.5) * 5
        const opening = (Math.PI / 4) * (1 - flight)
        const arm = radius * 1.36 * (1 + flight * 0.8)

        for (const [path, angle] of [
          [under[ink], spin + opening],
          [over[ink], spin - opening],
        ] as const) {
          const reachX = Math.cos(angle) * arm
          const reachY = Math.sin(angle) * arm
          path.moveTo(screenX - reachX, screenY - reachY)
          path.lineTo(screenX + reachX, screenY + reachY)
        }
      }
    }

    if (cloth) {
      context.fillStyle = theme.isDark ? QUIET_INKS.dark : QUIET_INKS.light
      context.fill(quiet)

      if (raw > 0 && raw < 1) {
        context.lineCap = 'round'
        context.lineWidth = threads[from] + (threads[from + 1] - threads[from]) * easeInOut(raw)
        inks.forEach((ink, index) => {
          context.strokeStyle = shadows[index]
          context.stroke(under[index])
          context.strokeStyle = ink
          context.stroke(over[index])
        })
      }

      context.globalAlpha = 0.45
      cloth.drawShade()
      context.globalAlpha = 1
    } else {
      for (const ink of PAPER_LAYERS) {
        context.fillStyle = inks[ink]
        context.fill(over[ink])
      }
    }

    const isResting = raw === 0 || raw === 1
    point(isResting)

    let isFluidMoving = false

    if (fluid && from === 0 && fluidActive) {
      fluidEnergy = Math.max(0, fluidEnergy - elapsed)

      if (mostOffset > 0.15 || fluidEnergy > 0) {
        isFluidMoving = true
      } else {
        const hadOffset = mostOffset > 0

        fluid.clear()
        offsetX.fill(0)
        offsetY.fill(0)
        fluidEnergy = 0
        fluidActive = false

        if (hadOffset && !isSettling) {
          isSettling = true
          draw(now)
          isSettling = false
        }
      }
    }

    const isLeaning = Math.abs(targetLeanX - lean.x) + Math.abs(targetLeanY - lean.y) > 0.0005
    const isWaiting = !hasScrolled && !isCalm
    const isMoving = shown !== progress || intro < 1

    return isMoving || isLeaning || isWaiting || isFluidMoving || (isFabric && !isCalm)
  }

  const loop = createFrameLoop(canvas, draw)

  const uncover = () => {
    covered = false
    bornAt = 0
    lastNow = 0
    draw(performance.now())
    loop.wake()
  }

  const movePointer = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect()
    const x = event.clientX - box.left
    const y = event.clientY - box.top

    if (pointer.isOver && !isCalm) {
      cloth?.push(x, y, Math.min(9, Math.hypot(x - pointer.x, y - pointer.y) * 0.3))
    }

    if (
      pointer.isOver &&
      fluid &&
      !isCalm &&
      latestIntro >= 1 &&
      latestFrom === 0 &&
      latestRaw === 0
    ) {
      const factor = 0.22

      fluid.push(
        x,
        y,
        clamp((x - pointer.x) * factor, -14, 14),
        clamp((y - pointer.y) * factor, -14, 14),
        isSmall ? 1.6 : 2.2,
      )
      fluidEnergy = 0.5
      fluidActive = true
    }

    Object.assign(pointer, { x, y, isOver: true })
    loop.wake()
  }

  const leave = () => {
    pointer.isOver = false
    loop.wake()
  }

  const resizeObserver = new ResizeObserver(loop.wake)

  canvas.addEventListener('pointermove', movePointer)
  canvas.addEventListener('pointerleave', leave)
  canvas.addEventListener('pointercancel', leave)
  window.addEventListener('scroll', loop.wake, { passive: true })
  resizeObserver.observe(canvas)

  return {
    // Another colour repaints the picture where it is, instead of starting it over.
    paint: (nextTheme: Theme) => {
      theme = nextTheme
      inks = MARK_INKS.map((name) => theme.inks[name])
      shadows = inks.map(darken)
      measure()
      loop.wake()
    },
    getRestingMarks,
    getRestingGrid,
    uncover,
    destroy: () => {
      canvas.removeEventListener('pointermove', movePointer)
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('pointercancel', leave)
      window.removeEventListener('scroll', loop.wake)
      resizeObserver.disconnect()
      loop.stop()
    },
  }
}
