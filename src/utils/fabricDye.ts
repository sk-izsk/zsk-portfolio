import { clamp, easeOut, seededRandom } from '@utils/canvas'
import { getThreadDelay, MIN_STITCH_RADIUS } from '@utils/fabricThreads'
import type { FluidDye } from '@utils/fluid'
import { darken } from '@utils/homeCloth'
import { MARK_INKS, MARK_SIZE } from '@utils/homeShapes'
import type { Theme } from '@utils/theme'

const FULL_TURN = Math.PI * 2
const DYE_LEAVE = 0.53

export const SWIRL_CENTRES = [
  [-0.62, -0.1, 1],
  [-0.2, 0.5, -1],
  [0.02, -0.42, 1],
  [0.45, 0.42, 1],
  [0.66, -0.3, -1],
] as const

export const getReach = (width: number, height: number, isPhone: boolean) =>
  Math.min(width, height) * (isPhone ? 0.52 : 0.44)

export const getBandWidth = (isPhone: boolean) => (isPhone ? 21 : 31)

export const getDyeColours = (theme: Theme): Array<string | null> => {
  const { ink, light, hot, extra, accent } = theme.inks

  return [extra, light, hot, null, accent, light, theme.isDark ? ink : theme.kind[0].background]
}

export interface DyePalette {
  colours: Array<string | null>
  shades: Array<string | null>
  ringCount: number
}

export const getDyePalette = (theme: Theme): DyePalette => {
  const ring = getDyeColours(theme)
  const marks = MARK_INKS.map((name) => theme.inks[name])
  const colours = [...ring, ...marks]

  return {
    colours,
    shades: colours.map((colour) => (colour ? darken(colour) : null)),
    ringCount: ring.length,
  }
}

export const getRingReach = (reach: number, progress: number) => {
  const rings = clamp(progress)

  if (rings >= 1) {
    return reach
  }

  const scaled = rings * 6
  const whole = Math.floor(scaled)

  return reach * ((whole + easeOut(scaled - whole)) / 6)
}

export const getDyeRemaining = (gather: number, delay: number) =>
  1 - clamp((gather * 1.5 - delay * 0.5) / DYE_LEAVE)

export interface DyeCells {
  cell: number
  left: number
  top: number
  columns: number
  rows: number
  size: number
  fray: Float32Array
  delays: Float32Array
}

export const createDyeCells = (
  width: number,
  height: number,
  cell: number,
  origin: { x: number; y: number },
): DyeCells => {
  const left = (origin.x % cell) - cell
  const top = (origin.y % cell) - cell
  const columns = Math.ceil((width - left) / cell)
  const rows = Math.ceil((height - top) / cell)
  const size = rows * columns
  const fray = new Float32Array(size)
  const delays = new Float32Array(size)

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const index = row * columns + column

      fray[index] = (seededRandom(row * 7.3) + seededRandom(column * 5.1 + 40) - 1) * cell * 0.9
      delays[index] = seededRandom(row * 91 + column)
    }
  }

  return { cell, left, top, columns, rows, size, fray, delays }
}

export const scatter = (
  x: Float32Array,
  y: Float32Array,
  width: number,
  height: number,
  reach: number,
) => {
  for (let day = 0; day < x.length; day += 1) {
    const angle = seededRandom(day) * FULL_TURN
    const distance = Math.sqrt(seededRandom(day + 1)) * reach * 0.97

    x[day] = width / 2 + Math.cos(angle) * distance
    y[day] = height / 2 + Math.sin(angle) * distance
  }
}

export const applyThreadDelays = (
  cells: DyeCells,
  marks: Float32Array,
  startX: Float32Array,
  startY: Float32Array,
  mapping: {
    width: number
    height: number
    sourceWidth: number
    sourceHeight: number
    scale: number
  },
) => {
  const { width, height, sourceWidth, sourceHeight, scale } = mapping
  const { cell, left, top, columns, rows, delays, size } = cells
  const count = Math.min(startX.length, Math.floor(marks.length / MARK_SIZE))

  for (let day = 0; day < count; day += 1) {
    const at = day * MARK_SIZE

    if (marks[at + 3] < MIN_STITCH_RADIUS) {
      continue
    }

    const x = width / 2 + (startX[day] - sourceWidth / 2) * scale
    const y = height / 2 + (startY[day] - sourceHeight / 2) * scale
    const column = Math.floor((x - left) / cell)
    const row = Math.floor((y - top) / cell)

    if (column >= 0 && column < columns && row >= 0 && row < rows) {
      delays[row * columns + column] = getThreadDelay(day)
    }
  }

  let maxDelay = 0

  for (let index = 0; index < size; index += 1) {
    if (delays[index] > maxDelay) {
      maxDelay = delays[index]
    }
  }

  return maxDelay
}

export const soak = (
  out: Uint8Array,
  dye: FluidDye,
  startX: Float32Array,
  startY: Float32Array,
  marks: Float32Array,
  palette: DyePalette,
  bandWidth: number,
  scale: number,
) => {
  const { colours, ringCount } = palette

  for (let day = 0; day < out.length; day += 1) {
    const at = day * MARK_SIZE
    const distance = dye.getDistance(startX[day], startY[day]) * scale
    const ring = Math.floor(distance / bandWidth + 0.5) % ringCount

    if (colours[ring]) {
      out[day] = ring
    } else {
      out[day] = ringCount + clamp(Math.round(marks[at + 4]), 0, MARK_INKS.length - 1)
    }
  }
}

export interface DyeState {
  width: number
  height: number
  reach: number
  bandWidth: number
  sourceWidth: number
  sourceHeight: number
  sourceReach: number
  cells: DyeCells
  palette: DyePalette
  dye: FluidDye
}

/** Draws the soaked cloth, thread by thread, narrowing where the loose threads are lifting. */
export const drawDye = (
  context: CanvasRenderingContext2D,
  state: DyeState,
  rings: number,
  gather: number,
) => {
  const {
    width,
    height,
    reach,
    bandWidth,
    sourceWidth,
    sourceHeight,
    sourceReach,
    cells,
    palette,
    dye,
  } = state
  const ringReach = getRingReach(reach, rings)

  if (ringReach <= 0) {
    return
  }

  const scale = reach / sourceReach
  const { cell, left, top, columns, rows, fray, delays } = cells
  const ringCount = palette.ringCount
  const paths: Path2D[] = []

  for (let index = 0; index < ringCount * 2; index += 1) {
    paths.push(new Path2D())
  }

  const long = cell * 1.02

  for (let row = 0; row < rows; row += 1) {
    const y = top + (row + 0.5) * cell
    const sourceY = sourceHeight / 2 + (y - height / 2) / scale

    if (sourceY < 0 || sourceY > sourceHeight) {
      continue
    }

    for (let column = 0; column < columns; column += 1) {
      const index = row * columns + column
      const remaining = getDyeRemaining(gather, delays[index])

      if (remaining <= 0) {
        continue
      }

      const x = left + (column + 0.5) * cell
      const sourceX = sourceWidth / 2 + (x - width / 2) / scale

      if (sourceX < 0 || sourceX > sourceWidth) {
        continue
      }

      const distance = dye.getDistance(sourceX, sourceY) * scale + fray[index]

      if (distance > ringReach) {
        continue
      }

      const band = Math.max(0, distance) / bandWidth
      const ring = Math.floor(band + 0.5) % ringCount

      if (!palette.colours[ring]) {
        continue
      }

      const f = (band + 0.5) % 1
      const edge =
        clamp(Math.min(f, 1 - f) * 4 + 0.35) *
        clamp(((ringReach - distance) / bandWidth) * 2) *
        remaining
      const thick = cell * 0.9 * edge

      if (thick < 0.4) {
        continue
      }

      const across = (row + column) % 2 === 0
      const path = paths[across ? ring : ring + ringCount]

      if (across) {
        path.rect(x - long / 2, y - thick / 2, long, thick)
      } else {
        path.rect(x - thick / 2, y - long / 2, thick, long)
      }
    }
  }

  for (let ring = 0; ring < ringCount; ring += 1) {
    const colour = palette.colours[ring]

    if (!colour) {
      continue
    }

    context.fillStyle = colour
    context.fill(paths[ring])

    const shade = palette.shades[ring]

    if (shade) {
      context.fillStyle = shade
      context.fill(paths[ring + ringCount])
    }
  }
}
