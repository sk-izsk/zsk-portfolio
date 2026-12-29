import { foldStrip } from '@utils/paperFold'
import { expect, it } from 'vitest'

it('keeps the open page flat in front and the strip in one piece', () => {
  const pages = foldStrip(2, 0, 5)
  const front = pages[2]
  const next = pages[3]

  expect(front.x).toBeCloseTo(0)
  expect(front.z).toBeCloseTo(0)
  expect(Math.abs(front.angle)).toBeCloseTo(0)
  // The right edge of one page is the left edge of the next.
  expect(next.x - Math.cos(next.angle) * 9.5).toBeCloseTo(9.5)
  expect(next.z - Math.sin(next.angle) * 9.5).toBeCloseTo(0)
})
