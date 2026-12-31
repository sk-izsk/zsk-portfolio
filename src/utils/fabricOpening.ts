import { fitCanvas, seededRandom } from '@utils/canvas'
import {
  applyThreadDelays,
  createDyeCells,
  drawDye,
  getBandWidth,
  getDyePalette,
  getDyeRemaining,
  getReach,
  scatter,
  soak,
  SWIRL_CENTRES,
  type DyeCells,
  type DyeState,
} from '@utils/fabricDye'
import { drawStitches, getThreadDelay, type ThreadState } from '@utils/fabricThreads'
import { createStepper, getFabricMoment, STEP_SECONDS } from '@utils/fabricTimeline'
import { createFluid, type FluidDye } from '@utils/fluid'
import { createHomeCloth, getThreadWidth, QUIET_INKS } from '@utils/homeCloth'
import { dayLevels } from '@utils/homeDays'
import { MARK_INKS, MARK_SIZE } from '@utils/homeShapes'
import { isPhone } from '@utils/media'
import { setOpeningState } from '@utils/openingGate'
import { playOpening, type OpeningFrame } from '@utils/openingPlayer'
import type { Theme } from '@utils/theme'

const GATHER_START = 2.2
const TAU = Math.PI * 2
const DROP_START = -30

interface PlayFabricOpeningOptions {
  layer: HTMLElement
  canvas: HTMLCanvasElement
  homeCanvas: HTMLCanvasElement
  theme: Theme
  getRestingMarks: () => Float32Array | null
  getRestingGrid: () => { cell: number; origin: { x: number; y: number } } | null
  uncover: () => void
}

/** Plays the marbled-cloth opening over the resting Fabric scene, then hands over to it. */
export const playFabricOpening = (options: PlayFabricOpeningOptions) => {
  const { layer, canvas, homeCanvas, theme, getRestingMarks, getRestingGrid, uncover } = options
  const palette = getDyePalette(theme)
  let width = 0
  let height = 0
  let phone = false
  let reach = 0
  let scale = 1
  let sourceWidth = 0
  let sourceHeight = 0
  let sourceReach = 0
  let sourceBand = 0
  let fluidCell = 0
  let cloth: ReturnType<typeof createHomeCloth> | null = null
  let marks: Float32Array | null = null
  let cells: DyeCells | null = null
  let dyeState: DyeState | null = null
  let threadState: ThreadState | null = null
  let fluid: ReturnType<typeof createFluid> | null = null
  let dyeMap: FluidDye | null = null
  let startX: Float32Array | null = null
  let startY: Float32Array | null = null
  let threadDelays: Float32Array | null = null
  let curlSeeds: Float32Array | null = null
  let spinSeeds: Float32Array | null = null
  let dyed: Uint8Array | null = null
  let maxDelay = 0
  let gathered = false
  const countSteps = createStepper()
  let simTime = 0
  let revealed = false
  let uncovered = false

  const revealScene = () => {
    if (uncovered) {
      return
    }

    uncover()
    uncovered = true
  }

  const measure = (context: CanvasRenderingContext2D) => {
    const homeBox = homeCanvas.getBoundingClientRect()
    const layerBox = layer.getBoundingClientRect()

    canvas.style.left = `${homeBox.left - layerBox.left}px`
    canvas.style.top = `${homeBox.top - layerBox.top}px`
    canvas.style.width = `${homeBox.width}px`
    canvas.style.height = `${homeBox.height}px`

    const size = fitCanvas(canvas, context)

    if (!size.width || !size.height) {
      throw new Error('The opening has no size')
    }

    const grid = getRestingGrid()

    if (!grid) {
      throw new Error('The portrait grid is not ready')
    }

    const resting = getRestingMarks()

    if (!resting || resting.length < dayLevels.length * MARK_SIZE) {
      throw new Error('The portrait is not ready')
    }

    width = size.width
    height = size.height
    phone = isPhone()
    reach = getReach(width, height, phone)

    if (!fluid) {
      fluid = createFluid(width, height, phone, true)

      if (!fluid.dye) {
        throw new Error('The dye map is not ready')
      }

      dyeMap = fluid.dye
      fluidCell = fluid.cell
      sourceWidth = width
      sourceHeight = height
      sourceReach = reach
      sourceBand = getBandWidth(phone)
      startX = new Float32Array(dayLevels.length)
      startY = new Float32Array(dayLevels.length)
      scatter(startX, startY, width, height, reach)
      threadDelays = new Float32Array(dayLevels.length)
      curlSeeds = new Float32Array(dayLevels.length)
      spinSeeds = new Float32Array(dayLevels.length)
      dyed = new Uint8Array(dayLevels.length)

      for (let day = 0; day < dayLevels.length; day += 1) {
        threadDelays[day] = getThreadDelay(day)
        curlSeeds[day] = seededRandom(day + 6)
        spinSeeds[day] = seededRandom(day + 2)
      }
    }

    if (!dyeMap || !startX || !startY || !threadDelays || !curlSeeds || !spinSeeds || !dyed) {
      throw new Error('The dye is not ready')
    }

    scale = reach / sourceReach
    cells = createDyeCells(width, height, grid.cell, grid.origin)
    marks = resting

    if (gathered) {
      maxDelay = applyThreadDelays(cells, marks, startX, startY, {
        width,
        height,
        sourceWidth,
        sourceHeight,
        scale,
      })
    }

    cloth = createHomeCloth({
      context,
      width,
      height,
      cell: grid.cell,
      origin: grid.origin,
      inks: MARK_INKS.map((name) => theme.inks[name]),
      isDark: theme.isDark,
      isPhone: phone,
      isCalm: false,
    })

    dyeState = {
      width,
      height,
      reach,
      // Scaled with the picture, so a resize keeps every ring in its colour.
      bandWidth: sourceBand * scale,
      sourceWidth,
      sourceHeight,
      sourceReach,
      cells,
      palette,
      dye: dyeMap,
    }
    threadState = {
      cloth,
      palette,
      marks,
      dyed,
      threadDelays,
      curlSeeds,
      spinSeeds,
      startX,
      startY,
      width,
      height,
      sourceWidth,
      sourceHeight,
      scale,
      threadWidth: getThreadWidth(grid.cell),
      quietInk: theme.isDark ? QUIET_INKS.dark : QUIET_INKS.light,
    }
  }

  const startGathering = () => {
    if (!cells || !marks || !dyeMap || !startX || !startY || !dyed) {
      throw new Error('The dye is not ready')
    }

    maxDelay = applyThreadDelays(cells, marks, startX, startY, {
      width,
      height,
      sourceWidth,
      sourceHeight,
      scale,
    })
    soak(dyed, dyeMap, startX, startY, marks, palette, sourceBand * scale, scale)
    gathered = true
  }

  const advanceSimulation = (steps: number) => {
    if (!fluid || !dyeMap || !cloth || !startX || !startY) {
      throw new Error('The cloth is not ready')
    }

    for (let step = 0; step < steps; step += 1) {
      const previous = simTime
      simTime += STEP_SECONDS
      const moment = getFabricMoment(simTime)

      for (let ring = 0; ring < 6; ring += 1) {
        const start = 0.35 + (ring * 0.85) / 6

        if (simTime >= start && previous < start) {
          cloth.push(width / 2, height / 2, 16)
        }
      }

      if (moment.swirl > 0 && moment.swirl < 1) {
        const force = Math.sin(moment.swirl * Math.PI) * 2.5 * (sourceReach / fluidCell / 21.7)

        for (let centre = 0; centre < SWIRL_CENTRES.length; centre += 1) {
          const swirlCentre = SWIRL_CENTRES[centre]
          const x = swirlCentre[0]
          const y = swirlCentre[1]
          const dir = swirlCentre[2]

          for (let n = 0; n < 8; n += 1) {
            const angle = (n * TAU) / 8

            fluid.push(
              sourceWidth / 2 + x * sourceReach * 1.15 + Math.cos(angle) * 0.23 * sourceReach,
              sourceHeight / 2 + y * sourceReach * 1.15 + Math.sin(angle) * 0.23 * sourceReach,
              -Math.sin(angle) * force * dir,
              Math.cos(angle) * force * dir,
              (0.1 * sourceReach) / fluidCell,
            )
          }
        }
      }

      if (simTime > 0.35) {
        const dyeHasLeft = gathered && getDyeRemaining(moment.gather, maxDelay) <= 0

        if (!dyeHasLeft) {
          fluid.flow(STEP_SECONDS, 0.5)
        }
      }

      if (simTime > 0.35 && simTime < GATHER_START && !gathered) {
        dyeMap.carry(startX, startY, STEP_SECONDS)
      }
    }
  }

  const drawFrame = ({ context, elapsed, delta, now }: OpeningFrame) => {
    const moment = getFabricMoment(elapsed)
    const handover = moment.gather === 1
    const steps = countSteps(delta)

    advanceSimulation(steps)

    if (!gathered && moment.gather > 0) {
      startGathering()
    }

    if (!cloth || !dyeState || !threadState) {
      throw new Error('The opening is not measured')
    }

    const dyeGone = gathered && getDyeRemaining(moment.gather, maxDelay) <= 0

    context.clearRect(0, 0, width, height)
    cloth.move(now, steps)
    cloth.drawGround()

    if (moment.rings > 0 && !dyeGone) {
      drawDye(context, dyeState, moment.rings, moment.gather)
    }

    if (moment.drop < 1) {
      const p = moment.drop

      context.fillStyle = theme.inks.extra
      context.beginPath()
      context.ellipse(
        width / 2,
        DROP_START + (height / 2 - DROP_START) * p * p,
        9,
        9 + 7 * p,
        0,
        0,
        TAU,
      )
      context.fill()
    }

    if (moment.gather > 0) {
      drawStitches(context, threadState, moment.gather)
    }

    context.globalAlpha = 0.45
    cloth.drawShade()
    context.globalAlpha = 1

    if (handover) {
      if (!revealed) {
        setOpeningState('reveal')
        revealScene()
        revealed = true
      }

      layer.style.opacity = `${1 - moment.reveal}`
    }

    return moment.isDone
  }

  const cleanup = () => {
    layer.style.removeProperty('opacity')

    for (const property of ['left', 'top', 'width', 'height']) {
      canvas.style.removeProperty(property)
    }
  }

  return playOpening({
    layer,
    canvas,
    sizeSource: homeCanvas,
    measure,
    draw: drawFrame,
    onCleanup: cleanup,
    onFinished: revealScene,
  })
}
