import { fitCanvas } from '@utils/canvas'
import { createHomeCloth, getThreadWidth, QUIET_INKS } from '@utils/homeCloth'
import { MARK_INKS } from '@utils/homeShapes'
import { isPhone } from '@utils/media'
import {
  createDyeCells,
  drawDye,
  getDyeRemaining,
  soakThreads,
  stirDye,
  tieDyeToThreads,
} from '@utils/opening/fabricDye'
import {
  createDyeBath,
  type DyeBath,
  type FabricStage,
  getDyePalette,
} from '@utils/opening/fabricStage'
import { drawStitches } from '@utils/opening/fabricThreads'
import {
  createStepper,
  getFabricMoment,
  RING_STARTS,
  STEP_SECONDS,
} from '@utils/opening/fabricTimeline'
import { setOpeningState } from '@utils/opening/gate'
import { playOpening } from '@utils/opening/player'
import type { Theme } from '@utils/theme'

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

/** Plays the marbled cloth over the resting Fabric scene, then hands over to it. */
export const playFabricOpening = ({
  layer,
  canvas,
  homeCanvas,
  theme,
  getRestingMarks,
  getRestingGrid,
  uncover,
}: PlayFabricOpeningOptions) => {
  const countSteps = createStepper()
  let bath: DyeBath | null = null
  let stage: FabricStage | null = null
  let time = 0
  let isGathering = false
  let isUncovered = false

  const uncoverOnce = () => {
    if (!isUncovered) {
      isUncovered = true
      uncover()
    }
  }

  // Exactly over the scene's canvas, so that both cloths have the same weave and folds.
  const placeCanvas = () => {
    const home = homeCanvas.getBoundingClientRect()
    const box = layer.getBoundingClientRect()

    Object.assign(canvas.style, {
      left: `${home.left - box.left}px`,
      top: `${home.top - box.top}px`,
      width: `${home.width}px`,
      height: `${home.height}px`,
    })
  }

  const measure = (context: CanvasRenderingContext2D) => {
    placeCanvas()

    const { width, height } = fitCanvas(canvas, context)
    const isSmall = isPhone()
    const grid = getRestingGrid()
    const marks = getRestingMarks()

    if (!width || !height || !grid || !marks) {
      throw new Error('The page is not ready for the opening')
    }

    bath ??= createDyeBath(width, height, isSmall)
    stage = {
      context,
      bath,
      cloth: createHomeCloth({
        context,
        width,
        height,
        ...grid,
        inks: MARK_INKS.map((name) => theme.inks[name]),
        isDark: theme.isDark,
        isPhone: isSmall,
        isCalm: false,
      }),
      cells: createDyeCells(width, height, grid.cell, grid.origin),
      palette: getDyePalette(theme),
      marks,
      width,
      height,
      scale: Math.min(width, height) / Math.min(bath.width, bath.height),
      threadWidth: getThreadWidth(grid.cell),
      quietInk: theme.isDark ? QUIET_INKS.dark : QUIET_INKS.light,
    }

    if (isGathering) {
      tieDyeToThreads(stage)
    }
  }

  const takeStep = ({ bath: dyeBath, cloth, width, height }: FabricStage) => {
    const { fluid, dye, startX, startY } = dyeBath
    const previous = time
    time += STEP_SECONDS
    const { rings, swirl, gather } = getFabricMoment(time)

    // Every drop that lands makes the cloth ripple.
    if (RING_STARTS.some((start) => previous < start && time >= start)) {
      cloth.push(width / 2, height / 2, 16)
    }

    if (swirl > 0 && swirl < 1) {
      stirDye(dyeBath, swirl)
    }

    // Once the slowest square is bare, there is nothing left to move.
    if (rings > 0 && getDyeRemaining(gather, 1) > 0) {
      fluid.flow(STEP_SECONDS, 0.5)
    }

    if (rings > 0 && !gather) {
      dye.carry(startX, startY, STEP_SECONDS)
    }
  }

  const drawDrop = ({ context, width, height }: FabricStage, drop: number) => {
    context.fillStyle = theme.inks.extra
    context.beginPath()
    context.ellipse(
      width / 2,
      DROP_START + (height / 2 - DROP_START) * drop * drop,
      9,
      9 + 7 * drop,
      0,
      0,
      Math.PI * 2,
    )
    context.fill()
  }

  return playOpening({
    canvas,
    sizeSource: homeCanvas,
    measure,
    draw: ({ context, elapsed, delta, now }) => {
      if (!stage) {
        throw new Error('The opening is not measured')
      }

      const { drop, rings, gather, reveal, isDone } = getFabricMoment(elapsed)
      const steps = countSteps(delta)

      for (let step = 0; step < steps; step += 1) {
        takeStep(stage)
      }

      if (gather > 0 && !isGathering) {
        isGathering = true
        tieDyeToThreads(stage)
        soakThreads(stage)
      }

      context.clearRect(0, 0, stage.width, stage.height)
      stage.cloth.move(now, steps)
      stage.cloth.drawGround()

      if (rings > 0 && getDyeRemaining(gather, 1) > 0) {
        drawDye(stage, rings, gather)
      }

      if (drop < 1) {
        drawDrop(stage, drop)
      }

      if (gather > 0) {
        drawStitches(stage, gather)
      }

      context.globalAlpha = 0.45
      stage.cloth.drawShade()
      context.globalAlpha = 1

      // The portrait is complete, so the same one in the page can take over while this one fades.
      if (gather === 1) {
        setOpeningState('reveal')
        uncoverOnce()
        layer.style.opacity = `${1 - reveal}`
      }

      return isDone
    },
    onCleanup: () => {
      layer.removeAttribute('style')
      canvas.removeAttribute('style')
    },
    onFinished: uncoverOnce,
  })
}
