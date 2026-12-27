import { lastDay } from '@utils/homeDays'
import { getDayInk, layoutHome, MARK_INKS, MARK_SIZE } from '@utils/homeShapes'
import { describe, expect, it } from 'vitest'

const CALENDAR = 1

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
