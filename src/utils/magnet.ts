import { clamp } from '@utils/canvas'

interface Box {
  left: number
  top: number
  width: number
  height: number
}

const PULL = 0.3

// `reach` is how close the pointer has to come and `max` how far the button moves, in pixels.
const ALONE = { reach: 44, max: 12 }
// Buttons in a row are 8px apart. Two neighbours that move towards each other, with the bounce of
// the spring, must still fit in that gap.
const IN_ROW = { reach: 4, max: 3 }

/** How far a button leans towards the pointer. It grows as the pointer gets closer, from nothing. */
export const getPull = (
  { left, top, width, height }: Box,
  x: number,
  y: number,
  isInRow = false,
) => {
  const { reach, max } = isInRow ? IN_ROW : ALONE
  const distance = Math.hypot(
    Math.max(left - x, 0, x - left - width),
    Math.max(top - y, 0, y - top - height),
  )
  const strength = PULL * Math.max(0, 1 - distance / reach)

  return {
    x: clamp((x - left - width / 2) * strength, -max, max),
    y: clamp((y - top - height / 2) * strength, -max, max),
  }
}
