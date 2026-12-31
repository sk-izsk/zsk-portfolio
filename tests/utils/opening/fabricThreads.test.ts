import { getDyeRemaining } from '@utils/opening/fabricDye'
import { getThreadDelay, getThreadProgress } from '@utils/opening/fabricStage'
import { getFlightPoint } from '@utils/opening/fabricThreads'
import { describe, expect, it } from 'vitest'

describe('fabric thread geometry', () => {
  it('starts a flight at its start point and ends exactly on its target', () => {
    const way = { startX: 120, startY: 80, targetX: 400, targetY: 300, curl: 0.4 }

    expect(getFlightPoint({ ...way, progress: 0 })).toEqual({ x: 120, y: 80, flight: 0 })
    expect(getFlightPoint({ ...way, progress: 1 })).toEqual({ x: 400, y: 300, flight: 0 })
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
