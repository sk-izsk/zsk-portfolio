import { clamp, easeOut, seededRandom } from '@utils/canvas'
import { MARK_SIZE } from '@utils/homeShapes'
import {
  type DyeBath,
  type FabricStage,
  getRing,
  getThreadDelay,
  toStageX,
  toStageY,
} from '@utils/opening/fabricStage'

const FULL_TURN = Math.PI * 2
const RING_COUNT = 6
const DYE_LEAVE = 0.53

// Where the dye is stirred, measured from the middle, and which way round.
const SWIRLS = [
  [-0.62, -0.1, 1],
  [-0.2, 0.5, -1],
  [0.02, -0.42, 1],
  [0.45, 0.42, 1],
  [0.66, -0.3, -1],
] as const

/** The squares of the weave. Each one loses its dye at its own moment. */
export interface DyeCells {
  cell: number
  left: number
  top: number
  columns: number
  rows: number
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
  const fray = new Float32Array(rows * columns)
  const delays = new Float32Array(rows * columns)

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const index = row * columns + column

      // Dye creeps along single threads, which frays its edge.
      fray[index] = (seededRandom(row * 7.3) + seededRandom(column * 5.1 + 40) - 1) * cell * 0.9
      delays[index] = seededRandom(row * 91 + column)
    }
  }

  return { cell, left, top, columns, rows, fray, delays }
}

export const getRingReach = (reach: number, progress: number) => {
  const rings = clamp(progress) * RING_COUNT
  const whole = Math.floor(rings)

  return (reach * (whole + easeOut(rings - whole))) / RING_COUNT
}

export const getDyeRemaining = (gather: number, delay: number) =>
  1 - clamp((gather * 1.5 - delay * 0.5) / DYE_LEAVE)

export const stirDye = ({ fluid, width, height, reach }: DyeBath, swirl: number) => {
  const cells = reach / fluid.cell
  const force = Math.sin(swirl * Math.PI) * 2.5 * (cells / 21.7)

  for (const [x, y, direction] of SWIRLS) {
    for (let spoon = 0; spoon < 8; spoon += 1) {
      const angle = (spoon * FULL_TURN) / 8
      const across = Math.cos(angle)
      const down = Math.sin(angle)

      fluid.push(
        width / 2 + (x * 1.15 + across * 0.23) * reach,
        height / 2 + (y * 1.15 + down * 0.23) * reach,
        -down * force * direction,
        across * force * direction,
        0.1 * cells,
      )
    }
  }
}

/** Lets the dye of a square leave together with the thread that lies on it. */
export const tieDyeToThreads = (stage: FabricStage) => {
  const { cells, marks, bath } = stage
  const { cell, left, top, columns, rows, delays } = cells

  for (let day = 0; day < bath.startX.length; day += 1) {
    const column = Math.floor((toStageX(stage, bath.startX[day]) - left) / cell)
    const row = Math.floor((toStageY(stage, bath.startY[day]) - top) / cell)
    const isOnCloth = column >= 0 && column < columns && row >= 0 && row < rows

    if (isOnCloth && marks[day * MARK_SIZE + 3]) {
      delays[row * columns + column] = getThreadDelay(day)
    }
  }
}

/** Gives every thread the colour of the dye it lies in. On bare cloth it keeps its own. */
export const soakThreads = ({ bath, palette, marks }: FabricStage) => {
  const { startX, startY, soaked, dye } = bath

  for (let day = 0; day < soaked.length; day += 1) {
    const ring = getRing(bath, palette.ringCount, dye.getDistance(startX[day], startY[day]))

    soaked[day] = palette.colours[ring] ? ring : palette.ringCount + marks[day * MARK_SIZE + 4]
  }
}

/** Draws the soaked cloth, thread by thread, thinner where the loose threads are lifting. */
export const drawDye = (stage: FabricStage, rings: number, gather: number) => {
  const { context, bath, cells, palette, width, height, scale } = stage
  const { cell, left, top, columns, rows, fray, delays } = cells
  const { colours, shades, ringCount } = palette
  const reach = getRingReach(bath.reach, rings) * scale
  const bandWidth = bath.bandWidth * scale
  // Over and under: every other thread runs the other way and lies a shade lower.
  const over = colours.map(() => new Path2D())
  const under = colours.map(() => new Path2D())
  const long = cell * 1.02

  for (let row = 0; row < rows; row += 1) {
    const y = top + (row + 0.5) * cell
    const bathY = bath.height / 2 + (y - height / 2) / scale

    for (let column = 0; column < columns; column += 1) {
      const index = row * columns + column
      const remaining = getDyeRemaining(gather, delays[index])
      const x = left + (column + 0.5) * cell
      const bathX = bath.width / 2 + (x - width / 2) / scale
      const isInBath = bathX >= 0 && bathX <= bath.width && bathY >= 0 && bathY <= bath.height

      if (!remaining || !isInBath) {
        continue
      }

      const distance = bath.dye.getDistance(bathX, bathY) * scale + fray[index]
      const ring = getRing(bath, ringCount, distance / scale)

      if (distance > reach || !colours[ring]) {
        continue
      }

      const across = (Math.max(0, distance) / bandWidth + 0.5) % 1
      const edge = clamp(Math.min(across, 1 - across) * 4 + 0.35)
      const thick = cell * 0.9 * edge * clamp(((reach - distance) / bandWidth) * 2) * remaining

      if (thick < 0.4) {
        continue
      }

      if ((row + column) % 2 === 0) {
        over[ring].rect(x - long / 2, y - thick / 2, long, thick)
      } else {
        under[ring].rect(x - thick / 2, y - long / 2, thick, long)
      }
    }
  }

  colours.forEach((colour, index) => {
    const shade = shades[index]

    if (colour && shade) {
      context.fillStyle = colour
      context.fill(over[index])
      context.fillStyle = shade
      context.fill(under[index])
    }
  })
}
