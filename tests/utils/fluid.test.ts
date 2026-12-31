import { createFluid } from '@utils/fluid'
import { describe, expect, it } from 'vitest'

const speed = ({ x, y }: { x: number; y: number }) => Math.hypot(x, y)
const isFiniteVelocity = ({ x, y }: { x: number; y: number }) =>
  Number.isFinite(x) && Number.isFinite(y)

describe('createFluid', () => {
  it('stays still without a push', () => {
    const fluid = createFluid(800, 600, false)

    expect(speed(fluid.read(400, 300))).toBe(0)

    fluid.flow(0.016)

    expect(speed(fluid.read(400, 300))).toBe(0)
  })

  it('moves near a push and settles back', () => {
    const fluid = createFluid(800, 600, false)

    fluid.push(400, 300, 10, 0, 2.2)
    fluid.flow(0.016)

    const near = speed(fluid.read(400, 300))
    const far = speed(fluid.read(40, 40))

    expect(near).toBeGreaterThan(0)
    expect(near).toBeGreaterThan(far)

    for (let step = 0; step < 500; step += 1) {
      fluid.flow(0.016)
    }

    expect(speed(fluid.read(400, 300))).toBeLessThan(0.001)
  })

  it('never produces NaN, including at the edges', () => {
    const fluid = createFluid(320, 240, true)

    fluid.push(0, 0, 14, 14, 1.6)
    fluid.push(320, 240, -14, -14, 1.6)
    fluid.push(-100, -100, 10, 10, 1.6)
    fluid.flow(1)

    for (const [x, y] of [
      [-50, -50],
      [0, 0],
      [160, 120],
      [320, 240],
      [500, 400],
    ]) {
      expect(isFiniteVelocity(fluid.read(x, y))).toBe(true)
    }

    fluid.flow(-1)
    fluid.flow(0)
    expect(isFiniteVelocity(fluid.read(160, 120))).toBe(true)

    fluid.clear()
    fluid.flow(0.016)
    expect(speed(fluid.read(160, 120))).toBe(0)
  })
})
