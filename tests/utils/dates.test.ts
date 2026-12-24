import { countMonths, formatMonth } from '@utils/dates'
import { describe, expect, it } from 'vitest'

describe('dates', () => {
  it('counts both the first and the last month', () => {
    expect(countMonths({ from: '2020-11', to: '2020-11' })).toBe(1)
    expect(countMonths({ from: '2020-11', to: '2026-03' })).toBe(65)
  })

  it('counts up to the day the site was built when there is no end', () => {
    expect(countMonths({ from: '2026-03' })).toBeGreaterThan(1)
  })

  it('writes the month in the language of the page, whatever the time zone', () => {
    expect(formatMonth('2026-03', 'en')).toBe('March 2026')
    expect(formatMonth('2026-03-01', 'fr')).toBe('mars 2026')
  })
})
