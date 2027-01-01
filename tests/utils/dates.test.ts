import { countMonths, formatDuration, formatMonth } from '@utils/dates'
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

  it('writes a length in whole years and months, in both languages', () => {
    expect(formatDuration(65, 'en')).toBe('5 years, 5 months')
    expect(formatDuration(65, 'fr')).toBe('5 ans, 5 mois')
    expect(formatDuration(12, 'en')).toBe('1 year')
    expect(formatDuration(12, 'fr')).toBe('1 an')
    expect(formatDuration(1, 'en')).toBe('1 month')
    expect(formatDuration(1, 'fr')).toBe('1 mois')
    expect(formatDuration(25, 'en')).toBe('2 years, 1 month')
    expect(formatDuration(25, 'fr')).toBe('2 ans, 1 mois')
  })
})
