import { getDyeRemaining } from '@utils/fabricDye'
import { getFlightPoint, getThreadDelay, getThreadProgress } from '@utils/fabricThreads'
import { describe, expect, it } from 'vitest'

describe('fabric thread geometry', () => {
  it('starts a flight at its start point and ends exactly on its target', () => {
    const point = { x: 0, y: 0, flight: 0 }

    getFlightPoint(point, 0, 120, 80, 400, 300, 0.4, 0, 0)
    expect(point.x).toBe(120)
    expect(point.y).toBe(80)
    expect(point.flight).toBe(0)

    getFlightPoint(point, 1, 120, 80, 400, 300, 0.4, 0, 0)
    expect(point.x).toBe(400)
    expect(point.y).toBe(300)
    expect(point.flight).toBe(0)
  })

  it('lands on the target with its cloth slide at the end', () => {
    const point = { x: 0, y: 0, flight: 0 }

    getFlightPoint(point, 1, 120, 80, 400, 300, 0.4, 6, -4)

    expect(point.x).toBe(406)
    expect(point.y).toBe(296)
  })

  it('has landed every thread delay by gather 1', () => {
    expect(getThreadProgress(1, 1)).toBe(1)

    for (let day = 0; day < 100; day += 1) {
      expect(getThreadProgress(1, getThreadDelay(day))).toBe(1)
    }
  })

  it('thins a cell as soon as its thread lifts', () => {
    const delay = 0.5
    const lift = delay / 3

    expect(getDyeRemaining(0, delay)).toBe(1)
    expect(getDyeRemaining(lift, delay)).toBe(1)
    expect(getDyeRemaining(lift + 0.01, delay)).toBeLessThan(1)
    expect(getDyeRemaining(lift + 0.01, delay)).toBeGreaterThan(0)
    expect(getDyeRemaining(1, delay)).toBe(0)
  })
})
