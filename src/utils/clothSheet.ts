import { clamp, seededRandom } from '@utils/canvas'

export const SHEET_WIDTH = 19
export const SHEET_HEIGHT = 13.4
// Points across and down. More points bend more finely and cost more to move.
export const COLUMNS = 30
export const ROWS = 22
// The points held by a peg.
export const PEG_COLUMNS = [0, 10, 19, 29]

const LINE_TOP = 7.4
const STEP_X = SHEET_WIDTH / (COLUMNS - 1)
const STEP_Y = SHEET_HEIGHT / (ROWS - 1)
const DRAG = 0.975
const GRAVITY = 0.021
const STIFFNESS = 9
// The wall behind the line, which no cloth goes through.
const WALL = -8.2

export interface Hand {
  x: number
  y: number
  // How fast the hand moves, which is what pushes the cloth.
  speedX: number
  speedY: number
}

export interface Sheet {
  // The points as x, y, z, now and one step ago. The difference is their speed.
  points: Float32Array
  before: Float32Array
}

/** The height of the line, which sags a little between its ends. */
export const getLineY = (x: number) =>
  LINE_TOP - 0.4 * Math.cos((clamp(x / 40, -1, 1) * Math.PI) / 2) - 0.1 * Math.sin(x * 0.4)

export const createSheet = (points: Float32Array, centerX: number): Sheet => {
  for (let point = 0; point < COLUMNS * ROWS; point += 1) {
    points[point * 3] += centerX
    points[point * 3 + 1] += LINE_TOP - SHEET_HEIGHT / 2
    // A cloth that starts perfectly flat would never begin to fold.
    points[point * 3 + 2] = (seededRandom(point) - 0.5) * 0.1
  }

  return { points, before: new Float32Array(points) }
}

// Pulls two points back to the distance the thread between them allows.
const tighten = (points: Float32Array, first: number, second: number, length: number) => {
  const x = points[second] - points[first]
  const y = points[second + 1] - points[first + 1]
  const z = points[second + 2] - points[first + 2]
  const distance = Math.sqrt(x * x + y * y + z * z) || 1e-6
  const correction = ((distance - length) / distance) * 0.5

  points[first] += x * correction
  points[first + 1] += y * correction
  points[first + 2] += z * correction
  points[second] -= x * correction
  points[second + 1] -= y * correction
  points[second + 2] -= z * correction
}

const move = ({ points, before }: Sheet, hand: Hand, time: number, phase: number, wind: number) => {
  const gust = wind * (1 + 0.8 * Math.sin(time * 0.55 + phase) * Math.sin(time * 0.21))

  for (let index = COLUMNS * 3; index < points.length; index += 3) {
    const x = points[index]
    const y = points[index + 1]
    const z = points[index + 2]
    const handX = x - hand.x
    const handY = y - hand.y
    const distance = handX * handX + handY * handY
    let pushX = 0
    let pushY = -GRAVITY
    let pushZ =
      gust *
      (Math.sin(x * 0.34 - time * 1.9 + phase) + 0.55 * Math.sin(y * 0.6 + time * 1.3) + 0.35)

    if (distance < 16) {
      const touch = Math.exp(-distance / 5)
      pushX += touch * hand.speedX * 0.014
      pushY += touch * hand.speedY * 0.008
      pushZ -= touch * 0.03 * Math.min(2, Math.abs(hand.speedX) + Math.abs(hand.speedY))
    }

    points[index] += (x - before[index]) * DRAG + pushX
    points[index + 1] += (y - before[index + 1]) * DRAG + pushY
    points[index + 2] += (z - before[index + 2]) * DRAG + pushZ
    before[index] = x
    before[index + 1] = y
    before[index + 2] = z
  }
}

const hold = ({ points, before }: Sheet, centerX: number) => {
  for (const column of PEG_COLUMNS) {
    const index = column * 3
    // Slightly closer together than the cloth is wide, so it hangs in folds.
    const x = centerX - SHEET_WIDTH / 2 + column * STEP_X * 0.985
    const y = getLineY(x) - 0.15

    points[index] = x
    points[index + 1] = y
    points[index + 2] = 0
    before[index] = x
    before[index + 1] = y
    before[index + 2] = 0
  }
}

/** Moves a sheet by one sixtieth of a second. */
export const stepSheet = (
  sheet: Sheet,
  centerX: number,
  hand: Hand,
  time: number,
  phase: number,
  wind: number,
) => {
  const { points } = sheet

  move(sheet, hand, time, phase, wind)

  for (let round = 0; round < STIFFNESS; round += 1) {
    for (let row = 0; row < ROWS; row += 1) {
      for (let column = 0; column < COLUMNS; column += 1) {
        const index = (row * COLUMNS + column) * 3

        if (column < COLUMNS - 1) {
          tighten(points, index, index + 3, STEP_X)
        }

        if (row < ROWS - 1) {
          tighten(points, index, index + COLUMNS * 3, STEP_Y)
        }
      }
    }

    hold(sheet, centerX)
  }

  for (let index = 2; index < points.length; index += 3) {
    points[index] = Math.max(points[index], WALL)
  }
}

/** Carries a whole sheet along the line without waking its folds. */
export const shiftSheet = ({ points, before }: Sheet, distance: number) => {
  for (let index = 0; index < points.length; index += 3) {
    points[index] += distance
    before[index] += distance
  }
}
