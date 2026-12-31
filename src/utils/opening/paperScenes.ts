import { clamp, easeInOut, easeOut, seededRandom, smoothstep } from '@utils/canvas'
import { dayLevels } from '@utils/homeDays'
import type { createDotPen, DotBatch } from '@utils/opening/dotPen'
import { drawOpeningName, type OpeningNameStyle } from '@utils/opening/paperName'
import { type OpeningColours, spiral } from '@utils/opening/paperShapes'
import type { getOpeningMoment } from '@utils/opening/paperTimeline'

const TAU = Math.PI * 2
const HALFTONE_GAP = 16
const GALAXY_START = 1.45

type Moment = ReturnType<typeof getOpeningMoment>

interface NamePlace {
  x: number
  y: number
  size: number
}

/** Everything the scenes need, measured once per window size. */
export interface PaperStage {
  context: CanvasRenderingContext2D
  pen: ReturnType<typeof createDotPen>
  colours: OpeningColours
  // Which colours lie on top, from the bottom up.
  order: readonly string[]
  width: number
  height: number
  isSmall: boolean
  name: string
  style: OpeningNameStyle
  // The name filling the window, and the same name in the headline.
  bigName: NamePlace
  headline: NamePlace
  // Where every day stands in the big name, and in the portrait.
  word: Array<{ x: number; y: number; r: number }>
  portrait: Array<{ x: number; y: number; r: number; ink: number }>
}

const mix = (from: number, to: number, progress: number) => from + (to - from) * progress

// How far the wave that brings the page colour back has come, from the right.
const getFront = ({ width }: PaperStage, print: number) => mix(-60, width + 320, print)

const fillPage = ({ context, width, height }: PaperStage, colour: string) => {
  context.fillStyle = colour
  context.fillRect(0, 0, width, height)
}

interface Halftone {
  colour: string
  reach: number
  band: number
  distance: (x: number, y: number) => number
  // Behind the edge the dots have grown into one flat colour, which is quicker to fill.
  fillSolid: (reach: number) => void
}

const drawHalftone = (
  { context, pen, order, width, height }: PaperStage,
  { colour, reach, band, distance, fillSolid }: Halftone,
) => {
  const batch: DotBatch = {}
  const solidReach = reach - band

  if (solidReach > 0) {
    context.fillStyle = colour
    fillSolid(solidReach)
  }

  for (let row = 0; row * HALFTONE_GAP <= height + HALFTONE_GAP; row += 1) {
    for (let x = ((row % 2) * HALFTONE_GAP) / 2; x <= width + HALFTONE_GAP; x += HALFTONE_GAP) {
      const y = row * HALFTONE_GAP
      const away = distance(x, y)

      if (away >= solidReach - HALFTONE_GAP) {
        const radius = HALFTONE_GAP * 0.74 * smoothstep(clamp((reach - away) / band))
        pen.dot(batch, colour, x, y, radius)
      }
    }
  }

  pen.flush(batch, order)
}

export const drawPage = (stage: PaperStage, { reveal }: Moment) => {
  const { context, colours, width, height } = stage

  // At the end the page fades away, and the real one shows through.
  context.clearRect(0, 0, width, height)
  context.globalAlpha = 1 - reveal
  fillPage(stage, colours.ground)
  context.globalAlpha = 1
}

export const drawRing = (stage: PaperStage, { t, load, squeeze }: Moment) => {
  if (t >= 1.42) {
    return
  }

  const { context, pen, colours, order, width, height } = stage
  const centerX = width / 2
  const centerY = height / 2
  const ring = Math.min(width, height) * 0.15 * (1 - squeeze * 0.94)
  const top = -Math.PI / 2
  const head = top - TAU * load
  const batch: DotBatch = {}

  context.strokeStyle = colours.text
  context.lineWidth = 1
  context.globalAlpha = 0.4
  context.beginPath()
  context.arc(centerX, centerY, ring, 0, TAU)
  context.stroke()
  context.globalAlpha = 1
  context.lineWidth = 4 + squeeze * 10
  context.beginPath()
  context.arc(centerX, centerY, ring, top, head, true)
  context.stroke()

  // Sparks that fly off as the ring passes.
  for (let spark = 0; spark < 90; spark += 1) {
    const at = spark / 90

    if (load < at) {
      break
    }

    const age = clamp((load - at) * 5)
    const angle = top - TAU * at
    const orbit = ring + (seededRandom(spark) - 0.3) * 70 * easeOut(age)

    pen.dot(
      batch,
      colours.text,
      centerX + Math.cos(angle) * orbit,
      centerY + Math.sin(angle) * orbit,
      3.4 * seededRandom(spark + 2) * (1 - age),
    )
  }

  pen.dot(
    batch,
    colours.ring,
    centerX + Math.cos(head) * ring,
    centerY + Math.sin(head) * ring,
    11 + squeeze * 12,
  )
  pen.flush(batch, order)
}

/** Ink floods out from the middle. */
export const drawNight = (stage: PaperStage, { t, flood, print }: Moment) => {
  if (t <= 1.38 || print === 1) {
    return
  }

  const { context, colours, width, height } = stage

  if (t >= 1.85) {
    fillPage(stage, colours.night)
    return
  }

  const centerX = width / 2
  const centerY = height / 2

  drawHalftone(stage, {
    colour: colours.night,
    reach: flood * (Math.hypot(centerX, centerY) + 240),
    band: 240,
    distance: (x, y) => Math.hypot(x - centerX, y - centerY),
    fillSolid: (reach) => {
      context.beginPath()
      context.arc(centerX, centerY, reach, 0, TAU)
      context.fill()
    },
  })
}

/** The page colour comes back as a wave from the right. */
export const drawWave = (stage: PaperStage, { print }: Moment) => {
  if (print === 0 || print === 1) {
    return
  }

  const { context, colours, width, height } = stage

  drawHalftone(stage, {
    colour: colours.ground,
    reach: getFront(stage, print),
    band: 300,
    distance: (x) => width - x,
    fillSolid: (reach) => context.fillRect(width - reach, 0, reach, height),
  })
}

/** Every day on its way: the galaxy, then the name, then the portrait. */
export const drawDays = (stage: PaperStage, { t, grow, spell, print, fly }: Moment) => {
  if (t <= GALAXY_START) {
    return
  }

  const { pen, colours, order, width, height, isSmall, word, portrait } = stage
  const front = getFront(stage, print)
  const time = t - GALAXY_START
  const batch: DotBatch = {}
  const trails: DotBatch = {}

  for (let day = 0; day < portrait.length; day += 1) {
    const level = dayLevels[day]
    const orbit = spiral(day, time, grow, width, height)
    const letter = word[day]
    const mark = portrait[day]
    const spelled = easeInOut(clamp(spell * 1.5 - seededRandom(day) * 0.5))
    const flown = easeInOut(clamp(fly * 1.5 - seededRandom(day + 3) * 0.5))
    const size = (level > 2 ? 3.6 : level ? 2.7 : 1.7) * orbit.s * (isSmall ? 0.7 : 1)
    // Highest halfway between the name and the portrait.
    const up = flown === 1 ? 0 : Math.sin(flown * Math.PI)
    const x =
      mix(mix(orbit.x, letter.x, spelled), mark.x, flown) + up * (seededRandom(day + 8) - 0.5) * 220
    const y =
      mix(mix(orbit.y, letter.y, spelled), mark.y, flown) + up * (seededRandom(day + 9) - 0.6) * 260
    const radius = mix(mix(size, letter.r, spelled), mark.r, flown) * (1 + up * 0.7)
    const isPrinted = front - 150 > width - x
    const nightInk = level > 2 ? colours.busy : level ? colours.active : colours.quiet
    const dayInk = flown > 0.35 ? colours.printed[mark.ink] : colours.text

    if (spelled < 0.6 && !isPrinted) {
      for (let trail = 1; trail < 4; trail += 1) {
        const earlier = spiral(day, time - trail * 0.035, grow, width, height)

        pen.dot(
          trails,
          nightInk,
          mix(earlier.x, letter.x, spelled),
          mix(earlier.y, letter.y, spelled),
          radius * (1 - trail * 0.24) * (1 - spelled / 0.6),
        )
      }
    }

    pen.dot(batch, isPrinted ? dayInk : nightInk, x, y, radius)
  }

  pen.flushRough(trails)
  pen.flush(batch, order)
}

/** The solid name follows the wave, then shrinks into the headline. */
export const drawName = (stage: PaperStage, { solid, print, shrink }: Moment) => {
  if (!solid) {
    return
  }

  const { context, colours, width, height, name, style, bigName, headline } = stage

  context.save()
  context.beginPath()
  context.rect(width - getFront(stage, print) + 190, 0, width * 2, height)
  context.clip()
  context.fillStyle = colours.text
  drawOpeningName(
    context,
    name,
    mix(bigName.x, headline.x, shrink),
    mix(bigName.y, headline.y, shrink),
    style,
    mix(bigName.size, headline.size, shrink),
  )
  context.restore()
}
