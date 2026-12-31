import { easeInOut, seededRandom } from '@utils/canvas'
import { isQuietStitch } from '@utils/homeCloth'
import { MARK_SIZE } from '@utils/homeShapes'
import {
  type FabricStage,
  getThreadDelay,
  getThreadProgress,
  toStageX,
  toStageY,
} from '@utils/opening/fabricStage'

interface Flight {
  progress: number
  startX: number
  startY: number
  targetX: number
  targetY: number
  curl: number
}

/** Where a loose thread is on its curved way from the dye to its place in the portrait. */
export const getFlightPoint = ({ progress, startX, startY, targetX, targetY, curl }: Flight) => {
  // Highest halfway, and flat on the cloth at both ends.
  const flight = progress === 1 ? 0 : Math.sin(progress * Math.PI)
  const dx = targetX - startX
  const dy = targetY - startY
  const bend = flight * curl

  return {
    x: startX + dx * progress - dy * bend,
    y: startY + dy * progress + dx * bend - flight * 26,
    flight,
  }
}

const addThread = (path: Path2D, x: number, y: number, angle: number, arm: number) => {
  const reachX = Math.cos(angle) * arm
  const reachY = Math.sin(angle) * arm

  path.moveTo(x - reachX, y - reachY)
  path.lineTo(x + reachX, y + reachY)
}

/** Draws the loose threads in flight and the stitches that have landed, as the scene does. */
export const drawStitches = (stage: FabricStage, gather: number) => {
  const { context, cloth, palette, marks, bath, threadWidth, quietInk } = stage
  const { colours, shades, ringCount } = palette
  const over = colours.map(() => new Path2D())
  const under = colours.map(() => new Path2D())
  const quiet = new Path2D()

  for (let day = 0; day < bath.soaked.length; day += 1) {
    const at = day * MARK_SIZE
    const radius = marks[at + 3]
    const progress = easeInOut(getThreadProgress(gather, getThreadDelay(day)))

    if (radius < 0.15 || !progress) {
      continue
    }

    // The cloth slides the stitch along as it lands, so that it doesn't jump at the end.
    const spot = cloth.getSpot(marks[at], marks[at + 1])
    const flown = getFlightPoint({
      progress,
      startX: toStageX(stage, bath.startX[day]),
      startY: toStageY(stage, bath.startY[day]),
      targetX: marks[at],
      targetY: marks[at + 1],
      curl: 0.16 + seededRandom(day + 6) * 0.22,
    })
    const { flight } = flown
    const x = flown.x + cloth.slidesX[spot] * progress
    const y = flown.y + cloth.slidesY[spot] * progress

    if (isQuietStitch(radius, threadWidth)) {
      // Too small for a loose thread: it appears as its short stitch.
      if (progress === 1 && radius > 0.4) {
        quiet.rect(x - radius, y - radius, radius * 2, radius * 2)
      }
    } else if (progress === 1) {
      cloth.stampStitch(marks[at + 4], x, y, radius)
    } else {
      // In the air a stitch is one loose thread. It opens into a cross when it lands.
      const spin = flight * (seededRandom(day + 2) - 0.5) * 5
      const opening = (Math.PI / 4) * (1 - flight)
      const arm = radius * 1.36 * (1 + flight * 0.9)
      const colour = progress < 0.62 ? bath.soaked[day] : ringCount + marks[at + 4]

      addThread(under[colour], x, y, spin + opening, arm)
      addThread(over[colour], x, y, spin - opening, arm)
    }
  }

  context.fillStyle = quietInk
  context.fill(quiet)
  context.lineCap = 'round'
  context.lineWidth = threadWidth
  colours.forEach((colour, index) => {
    const shade = shades[index]

    if (colour && shade) {
      context.strokeStyle = shade
      context.stroke(under[index])
      context.strokeStyle = colour
      context.stroke(over[index])
    }
  })
}
