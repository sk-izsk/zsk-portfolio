import { dayLevels } from '@utils/homeDays'
import { MARK_INKS } from '@utils/homeShapes'
import { getOpeningColours, ORBIT, spiral } from '@utils/opening/paperShapes'
import { colourNames, themes } from '@utils/theme'
import { describe, expect, it } from 'vitest'

describe('getOpeningColours', () => {
  it('matches the Pink sample', () => {
    const colours = getOpeningColours(themes.pink)

    expect(colours.ground).toBe('#f3a9bb')
    expect(colours.text).toBe('#3b0a1d')
    expect(colours.ring).toBe('#d3123f')
    expect(colours.night).toBe('#3b0a1d')
    expect(colours.busy).toBe('#ff6f87')
    expect(colours.active).toBe('#fff4f2')
    expect(colours.quiet).toBe('#fff4f2')
    expect(colours.printed).toEqual(['#3b0a1d', '#fff4f2', '#d3123f', '#d3123f', '#d3123f'])
  })

  it('matches the Cherry sample', () => {
    const colours = getOpeningColours(themes.cherry)

    expect(colours.ground).toBe('#2c0615')
    expect(colours.text).toBe('#ffd3dc')
    expect(colours.ring).toBe('#ffa3b5')
    expect(colours.night).toBe('#f3a9bb')
    expect(colours.busy).toBe('#d3123f')
    expect(colours.active).toBe('#fff4f2')
    expect(colours.quiet).toBe('#3b0a1d')
    expect(colours.printed).toEqual(['#e52d50', '#fff4f2', '#ffa3b5', '#8a1f42', '#ffa3b5'])
  })

  it('gives every Paper set defined colours', () => {
    const papers = colourNames.filter((name) => themes[name].look === 'paper')

    expect(papers.length).toBeGreaterThan(0)

    for (const name of papers) {
      const colours = getOpeningColours(themes[name])
      const values = [
        colours.ground,
        colours.text,
        colours.ring,
        colours.night,
        colours.busy,
        colours.active,
        colours.quiet,
        ...colours.printed,
      ]

      expect(values.every((value) => Boolean(value))).toBe(true)
      expect(colours.printed).toHaveLength(MARK_INKS.length)
    }
  })
})

describe('spiral', () => {
  it('keeps every day at the centre when grow is zero', () => {
    expect(ORBIT).toHaveLength(dayLevels.length)

    for (const day of [0, 1, 100, dayLevels.length - 1]) {
      const point = spiral(day, 0.7, 0, 1200, 800)

      expect(point.x).toBe(600)
      expect(point.y).toBe(400)
      expect(Number.isFinite(point.s)).toBe(true)
    }
  })
})
