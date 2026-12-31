import { getOpeningMoment, OPENING_SECONDS } from '@utils/opening/paperTimeline'
import { describe, expect, it } from 'vitest'

const PROGRESS_KEYS = [
  'load',
  'squeeze',
  'flood',
  'grow',
  'spell',
  'print',
  'solid',
  'fly',
  'shrink',
  'reveal',
] as const

describe('getOpeningMoment', () => {
  it('starts at zero', () => {
    const moment = getOpeningMoment(0)

    expect(moment.t).toBe(0)
    for (const key of PROGRESS_KEYS) {
      expect(moment[key]).toBe(0)
    }
    expect(moment.isDone).toBe(false)
  })

  it('finishes at four seconds and not before', () => {
    expect(OPENING_SECONDS).toBe(4)
    expect(getOpeningMoment(4).isDone).toBe(true)
    expect(getOpeningMoment(3.999).isDone).toBe(false)
    expect(getOpeningMoment(4.5).isDone).toBe(true)
  })

  it('stays between zero and one and never goes down', () => {
    let previous = getOpeningMoment(0)

    for (let elapsed = 0.002; elapsed <= 4; elapsed += 0.002) {
      const moment = getOpeningMoment(elapsed)

      for (const key of PROGRESS_KEYS) {
        expect(moment[key]).toBeGreaterThanOrEqual(0)
        expect(moment[key]).toBeLessThanOrEqual(1)
        expect(moment[key]).toBeGreaterThanOrEqual(previous[key])
      }

      previous = moment
    }
  })

  it('ends with the flight, shrink and reveal complete', () => {
    const moment = getOpeningMoment(4)

    expect(moment.fly).toBe(1)
    expect(moment.shrink).toBe(1)
    expect(moment.reveal).toBe(1)
    expect(moment.t).toBeGreaterThanOrEqual(5.6)
  })
})
