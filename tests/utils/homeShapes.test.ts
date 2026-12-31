import { lastDay } from '@utils/homeDays'
import {
  EYE_DISTANCE,
  getDayInk,
  getHomeCenter,
  layoutHome,
  MARK_INKS,
  MARK_SIZE,
  projectShape,
} from '@utils/homeShapes'
import { describe, expect, it } from 'vitest'

const CALENDAR = 1

describe('getHomeCenter', () => {
  it('turns around the right side on desktop and the top middle on a phone', () => {
    expect(getHomeCenter(1000, 800, false)).toEqual({ x: 710, y: 400 })
    expect(getHomeCenter(1000, 800, true)).toEqual({ x: 500, y: 240 })
  })
})

describe('projectShape', () => {
  const center = { x: 50, y: 100 }

  it('leaves a mark at depth zero where it is', () => {
    const shape = new Float32Array([10, 20, 0, 5, 2])
    const projected = projectShape(shape, center)

    expect(Array.from(projected)).toEqual([10, 20, 0, 5, 2])
  })

  it('scales position and radius around the centre by the eye distance', () => {
    const shape = new Float32Array([10, 20, 550, 5, 3])
    const projected = projectShape(shape, center)
    const zoom = EYE_DISTANCE / (EYE_DISTANCE - 550)

    expect(projected[0]).toBeCloseTo(50 + (10 - 50) * zoom)
    expect(projected[1]).toBeCloseTo(100 + (20 - 100) * zoom)
    expect(projected[2]).toBe(550)
    expect(projected[3]).toBeCloseTo(5 * zoom)
    expect(projected[4]).toBe(3)
  })

  it('caps depth at 900', () => {
    const shape = new Float32Array([10, 20, 1200, 5, 2])
    const projected = projectShape(shape, center)
    const zoom = EYE_DISTANCE / (EYE_DISTANCE - 900)

    expect(projected[0]).toBeCloseTo(50 + (10 - 50) * zoom)
    expect(projected[3]).toBeCloseTo(5 * zoom)
  })
})

describe('getDayInk', () => {
  it.each([
    ['paper', ['ink', 'light', 'ink']],
    ['fabric', ['ink', 'light', 'hot']],
  ] as const)('colours a quiet, active and busy day on %s', (look, inks) => {
    expect([0, 2, 3].map((level) => MARK_INKS[getDayInk(level, look)])).toEqual(inks)
  })
})

describe('layoutHome', () => {
  it.each([
    ['paper', 1009, 714],
    ['fabric', 1009, 714],
    ['paper', 1920, 1026],
    ['fabric', 1920, 1026],
  ] as const)(
    'keeps the newest days on %s above the Ask AI button at %i × %i',
    (look, width, height) => {
      const { shapes, labels } = layoutHome({
        width,
        height,
        look,
        isDark: false,
        isPhone: false,
        lastWord: '',
        jobNames: { fusion: 'a', guiker: 'b', swiftConnect: 'c', ownBuilds: 'd' },
      })
      const buttonTop = height - 160
      const newest = Array.from({ length: 60 }, (_, index) => {
        const at = (lastDay - index) * MARK_SIZE
        return shapes[CALENDAR][at + 1] + shapes[CALENDAR][at + 3]
      })

      expect(Math.max(...newest)).toBeLessThanOrEqual(buttonTop)
      expect(Math.max(...labels.map(({ y }) => y))).toBeLessThan(buttonTop)
    },
  )
})
