import { getPull } from '@utils/magnet'
import { describe, expect, it } from 'vitest'

const box = { left: 100, top: 100, width: 200, height: 50 }

describe('getPull', () => {
  it('ignores a pointer that is far away', () => {
    expect(getPull(box, 400, 125)).toEqual({ x: 0, y: 0 })
  })

  it('leans towards the pointer, more when it is closer', () => {
    const near = getPull(box, 310, 125)
    const far = getPull(box, 335, 125)

    expect(near.x).toBeGreaterThan(far.x)
    expect(far.x).toBeGreaterThan(0)
    expect(getPull(box, 180, 110).x).toBeLessThan(0)
    expect(getPull(box, 180, 110).y).toBeLessThan(0)
  })

  it('leaves the neighbours in a tight row alone', () => {
    expect(getPull(box, 310, 125, true)).toEqual({ x: 0, y: 0 })
    expect(getPull(box, 299, 125, true).x).toBe(3)
  })

  it('never moves a wide button far', () => {
    expect(getPull({ ...box, width: 2000 }, 2099, 125).x).toBe(12)
  })
})
