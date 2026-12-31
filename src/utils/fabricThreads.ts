import { clamp, easeInOut, seededRandom } from '@utils/canvas'
import { isQuietStitch, type createHomeCloth } from '@utils/homeCloth'
import { MARK_SIZE } from '@utils/homeShapes'
import type { DyePalette } from '@utils/fabricDye'

const QUARTER_TURN = Math.PI / 4

export const MIN_STITCH_RADIUS = 0.15

export const getThreadDelay = (day: number) => seededRandom(day + 3)

/** How far a thread has moved from its loose start point, before easing. */
export const getThreadProgress = (gather: number, delay: number) =>
  clamp(gather * 1.5 - delay * 0.5)

export interface FlightPoint {
  x: number
  y: number
  flight: number
}

/**
 * Where a loose thread is at `progress`, from its start point to its landed mark.
 * The cloth's slide is added at the target, scaled by progress, so landing never jumps.
 */
export const getFlightPoint = (
  out: FlightPoint,
  progress: number,
  startX: number,
  startY: number,
  targetX: number,
  targetY: number,
  curlSeed: number,
  slideX: number,
  slideY: number,
) => {
  if (progress <= 0) {
    out.x = startX
    out.y = startY
    out.flight = 0
    return out
  }

  if (progress >= 1) {
    out.x = targetX + slideX
    out.y = targetY + slideY
    out.flight = 0
    return out
  }

  const flight = Math.sin(progress * Math.PI)
  const dx = targetX - startX
  const dy = targetY - startY
  const curl = flight * (0.16 + curlSeed * 0.22)

  out.x = startX + dx * progress - dy * curl + slideX * progress
  out.y = startY + dy * progress + dx * curl - flight * 26 + slideY * progress
  out.flight = flight

  return out
}

export interface ThreadState {
  cloth: ReturnType<typeof createHomeCloth>
  palette: DyePalette
  marks: Float32Array
  dyed: Uint8Array
  threadDelays: Float32Array
  curlSeeds: Float32Array
  spinSeeds: Float32Array
  startX: Float32Array
  startY: Float32Array
  width: number
  height: number
  sourceWidth: number
  sourceHeight: number
  scale: number
  threadWidth: number
  quietInk: string
}

/** Draws the loose threads in flight and the landed stitches of the resting portrait. */
export const drawStitches = (
  context: CanvasRenderingContext2D,
  state: ThreadState,
  gather: number,
) => {
  const {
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
    threadWidth,
    quietInk,
  } = state
  const count = palette.colours.length
  const over: Path2D[] = []
  const under: Path2D[] = []

  for (let index = 0; index < count; index += 1) {
    over.push(new Path2D())
    under.push(new Path2D())
  }

  const quiet = new Path2D()
  const point: FlightPoint = { x: 0, y: 0, flight: 0 }
  let hasQuiet = false
  let hasLoose = false

  for (let day = 0; day < threadDelays.length; day += 1) {
    const at = day * MARK_SIZE
    const radius = marks[at + 3]

    if (radius < MIN_STITCH_RADIUS) {
      continue
    }

    const p = easeInOut(getThreadProgress(gather, threadDelays[day]))

    if (!p) {
      continue
    }

    const targetX = marks[at]
    const targetY = marks[at + 1]
    const quietDay = isQuietStitch(radius, threadWidth)

    if (p === 1) {
      const spot = cloth.getSpot(targetX, targetY)
      const x = targetX + cloth.slidesX[spot]
      const y = targetY + cloth.slidesY[spot]

      if (quietDay) {
        if (radius > 0.4) {
          quiet.rect(x - radius, y - radius, radius * 2, radius * 2)
          hasQuiet = true
        }
      } else {
        cloth.stampStitch(marks[at + 4], x, y, radius)
      }

      continue
    }

    // A quiet day is too small for a loose thread; it appears as its short stitch on landing.
    if (quietDay) {
      continue
    }

    const looseX = width / 2 + (startX[day] - sourceWidth / 2) * scale
    const looseY = height / 2 + (startY[day] - sourceHeight / 2) * scale
    const spot = cloth.getSpot(targetX, targetY)

    getFlightPoint(
      point,
      p,
      looseX,
      looseY,
      targetX,
      targetY,
      curlSeeds[day],
      cloth.slidesX[spot],
      cloth.slidesY[spot],
    )

    const spin = point.flight * (spinSeeds[day] - 0.5) * 5
    const opening = QUARTER_TURN * (1 - point.flight)
    const arm = radius * 1.36 * (1 + point.flight * 0.9)
    const ownColour = palette.ringCount + Math.round(marks[at + 4])
    const colourIndex = p < 0.62 ? dyed[day] : ownColour
    const shadeX = Math.cos(spin + opening) * arm
    const shadeY = Math.sin(spin + opening) * arm
    const lightX = Math.cos(spin - opening) * arm
    const lightY = Math.sin(spin - opening) * arm

    under[colourIndex].moveTo(point.x - shadeX, point.y - shadeY)
    under[colourIndex].lineTo(point.x + shadeX, point.y + shadeY)
    over[colourIndex].moveTo(point.x - lightX, point.y - lightY)
    over[colourIndex].lineTo(point.x + lightX, point.y + lightY)
    hasLoose = true
  }

  if (hasQuiet) {
    context.fillStyle = quietInk
    context.fill(quiet)
  }

  if (hasLoose) {
    context.lineCap = 'round'
    context.lineWidth = threadWidth

    for (let index = 0; index < count; index += 1) {
      const colour = palette.colours[index]

      if (!colour) {
        continue
      }

      const shade = palette.shades[index]

      if (shade) {
        context.strokeStyle = shade
        context.stroke(under[index])
      }

      context.strokeStyle = colour
      context.stroke(over[index])
    }
  }
}
