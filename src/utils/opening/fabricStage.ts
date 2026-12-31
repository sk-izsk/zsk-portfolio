import { clamp, seededRandom } from '@utils/canvas'
import { createFluid } from '@utils/fluid'
import { type createHomeCloth, darken } from '@utils/homeCloth'
import { dayLevels } from '@utils/homeDays'
import { MARK_INKS } from '@utils/homeShapes'
import type { DyeCells } from '@utils/opening/fabricDye'
import type { Theme } from '@utils/theme'

export const getDyeColours = (theme: Theme): Array<string | null> => {
  const { ink, light, hot, extra, accent } = theme.inks

  // The empty ring is bare cloth.
  return [extra, light, hot, null, accent, light, theme.isDark ? ink : theme.kind[0].background]
}

export interface DyePalette {
  // The rings of dye first, then the inks of the portrait.
  colours: Array<string | null>
  shades: Array<string | null>
  ringCount: number
}

export const getDyePalette = (theme: Theme): DyePalette => {
  const rings = getDyeColours(theme)
  const colours = [...rings, ...MARK_INKS.map((name) => theme.inks[name])]

  return {
    colours,
    shades: colours.map((colour) => colour && darken(colour)),
    ringCount: rings.length,
  }
}

/** The dye and the threads in it. It keeps the size it started with, also after a resize. */
export const createDyeBath = (width: number, height: number, isPhone: boolean) => {
  const fluid = createFluid(width, height, isPhone, true)
  const { dye } = fluid

  if (!dye) {
    throw new Error('The dye map is not ready')
  }

  const reach = Math.min(width, height) * (isPhone ? 0.52 : 0.44)
  const startX = new Float32Array(dayLevels.length)
  const startY = new Float32Array(dayLevels.length)

  for (let day = 0; day < dayLevels.length; day += 1) {
    const angle = seededRandom(day) * Math.PI * 2
    const distance = Math.sqrt(seededRandom(day + 1)) * reach * 0.97

    startX[day] = width / 2 + Math.cos(angle) * distance
    startY[day] = height / 2 + Math.sin(angle) * distance
  }

  return {
    fluid,
    dye,
    width,
    height,
    reach,
    bandWidth: isPhone ? 21 : 31,
    // Where the thread of each day lies in the dye, and which colour of the palette it soaked up.
    startX,
    startY,
    soaked: new Uint8Array(dayLevels.length),
  }
}

export type DyeBath = ReturnType<typeof createDyeBath>

/** Everything the drawing needs, measured once per window size. */
export interface FabricStage {
  context: CanvasRenderingContext2D
  bath: DyeBath
  cloth: ReturnType<typeof createHomeCloth>
  cells: DyeCells
  palette: DyePalette
  marks: Float32Array
  width: number
  height: number
  // The size of the picture now, compared with the bath.
  scale: number
  threadWidth: number
  quietInk: string
}

// From the bath to the canvas, around the middle of both.
export const toStageX = ({ width, bath, scale }: FabricStage, x: number) =>
  width / 2 + (x - bath.width / 2) * scale

export const toStageY = ({ height, bath, scale }: FabricStage, y: number) =>
  height / 2 + (y - bath.height / 2) * scale

export const getRing = (bath: DyeBath, ringCount: number, distance: number) =>
  Math.floor(Math.max(0, distance) / bath.bandWidth + 0.5) % ringCount

export const getThreadDelay = (day: number) => seededRandom(day + 3)

/** How far a thread has moved from its loose start point, before easing. */
export const getThreadProgress = (gather: number, delay: number) =>
  clamp(gather * 1.5 - delay * 0.5)
