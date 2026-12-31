import {
  createStepper,
  FABRIC_OPENING_SECONDS,
  getFabricMoment,
} from '@utils/opening/fabricTimeline'
import { describe, expect, it } from 'vitest'

const PROGRESS_KEYS = ['drop', 'rings', 'swirl', 'gather', 'reveal'] as const

describe('getFabricMoment', () => {
  it('starts at zero', () => {
    const moment = getFabricMoment(0)

    for (const key of PROGRESS_KEYS) {
      expect(moment[key]).toBe(0)
    }
    expect(moment.isDone).toBe(false)
  })

  it('has the approved window edges', () => {
    expect(getFabricMoment(0.35).drop).toBe(1)
    expect(getFabricMoment(0.35).rings).toBe(0)
    expect(getFabricMoment(0.775).rings).toBeCloseTo(0.5)
    expect(getFabricMoment(0.8).swirl).toBe(0)
    expect(getFabricMoment(1.55).swirl).toBeCloseTo(0.5)
    expect(getFabricMoment(2.2).gather).toBe(0)
    expect(getFabricMoment(3).gather).toBeCloseTo(0.5)
    expect(getFabricMoment(3.8).gather).toBe(1)
    expect(getFabricMoment(3.8).reveal).toBe(0)
    expect(getFabricMoment(4).reveal).toBeCloseTo(0.5)
    expect(getFabricMoment(4.2).reveal).toBe(1)
  })

  it('stays between zero and one and never goes down', () => {
    let previous = getFabricMoment(0)

    for (let elapsed = 0.002; elapsed <= FABRIC_OPENING_SECONDS; elapsed += 0.002) {
      const moment = getFabricMoment(elapsed)

      for (const key of PROGRESS_KEYS) {
        expect(moment[key]).toBeGreaterThanOrEqual(0)
        expect(moment[key]).toBeLessThanOrEqual(1)
        expect(moment[key]).toBeGreaterThanOrEqual(previous[key])
      }

      previous = moment
    }
  })

  it('has every thread landed when the reveal starts', () => {
    expect(getFabricMoment(3.8).gather).toBe(1)

    for (let elapsed = 3.8; elapsed <= FABRIC_OPENING_SECONDS; elapsed += 0.01) {
      expect(getFabricMoment(elapsed).gather).toBe(1)
    }
  })

  it('finishes at 4.2 seconds and not before', () => {
    expect(FABRIC_OPENING_SECONDS).toBe(4.2)
    expect(getFabricMoment(4.2).isDone).toBe(true)
    expect(getFabricMoment(4.199).isDone).toBe(false)
  })
})

describe('createStepper', () => {
  it.each([24, 60, 120, 144, 240])('takes 60 steps in a second on a %i Hz screen', (rate) => {
    const countSteps = createStepper()
    let steps = 0

    for (let frame = 0; frame < rate; frame += 1) {
      steps += countSteps(1 / rate)
    }

    expect(steps).toBe(60)
  })
})
