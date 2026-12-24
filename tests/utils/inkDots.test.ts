import { getDotRadius } from '@utils/inkDots'
import { describe, expect, it } from 'vitest'

describe('getDotRadius', () => {
  it('starts with nothing and grows from the place clicked', () => {
    expect(getDotRadius(0, 0)).toBe(0)
    expect(getDotRadius(0.3, 0)).toBeGreaterThan(getDotRadius(0.3, 0.5))
  })

  it('leaves no gaps before the text appears', () => {
    // The point farthest from every dot, in rows that are 16px apart and shifted by half a dot.
    expect(getDotRadius(0.8, 1)).toBeGreaterThan((16 ** 2 + 8 ** 2) / 32)
  })
})
