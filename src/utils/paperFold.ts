import { clamp } from '@utils/canvas'
import { COLUMNS, ROWS, SHEET_HEIGHT, SHEET_WIDTH } from '@utils/clothSheet'

// How far the pages beside the open one fold away, in radians.
const FOLD = 0.42
const TOP = 7.1

export interface FoldedPage {
  x: number
  z: number
  angle: number
}

/** Flat in front of you, folded away beside it, flat again after that, like a folded leaflet. */
const getAngle = (distance: number, tension: number) =>
  -FOLD * (1 - 0.55 * tension) * Math.sin((distance * Math.PI) / 2)

/**
 * Lays out one long folded strip of paper. `center` is the page in front, and can be between two.
 * `tension` goes from 0 at rest to 1 when the strip is pulled hard, which opens the folds.
 */
export const foldStrip = (center: number, tension: number, pageCount: number) => {
  let x = 0
  let z = 0
  const pages = Array.from({ length: pageCount }, (_, page): FoldedPage => {
    const angle = getAngle(page - center, tension)
    const halfX = (Math.cos(angle) * SHEET_WIDTH) / 2
    const halfZ = (Math.sin(angle) * SHEET_WIDTH) / 2
    const place = { x: x + halfX, z: z + halfZ, angle }

    x += halfX * 2
    z += halfZ * 2

    return place
  })

  // The point in front of the eye stays there while the strip moves past it.
  const nearest = clamp(Math.round(center), 0, pageCount - 1)
  const front = pages[nearest]
  const along = (center - nearest) * SHEET_WIDTH
  const frontX = front.x + Math.cos(front.angle) * along
  const frontZ = front.z + Math.sin(front.angle) * along

  for (const page of pages) {
    page.x -= frontX
    page.z -= frontZ
  }

  return pages
}

/** Paper only bends one way, so every point of a column leans the same. */
export const layPage = (points: Float32Array, { x, z, angle }: FoldedPage) => {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)

  for (let column = 0; column < COLUMNS; column += 1) {
    const along = (column / (COLUMNS - 1) - 0.5) * SHEET_WIDTH
    const edge = (along / (SHEET_WIDTH / 2)) ** 2
    // A little spring left from the folds.
    const bend = 0.45 * (1 - edge)

    for (let row = 0; row < ROWS; row += 1) {
      const index = (row * COLUMNS + column) * 3

      points[index] = x + along * cos - bend * sin
      points[index + 1] = TOP - (row / (ROWS - 1)) * SHEET_HEIGHT
      points[index + 2] = z + along * sin + bend * cos
    }
  }
}
