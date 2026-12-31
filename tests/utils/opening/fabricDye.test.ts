import { getRingReach } from '@utils/opening/fabricDye'
import { getDyeColours, getDyePalette } from '@utils/opening/fabricStage'
import { MARK_INKS } from '@utils/homeShapes'
import { colourNames, themes } from '@utils/theme'
import { describe, expect, it } from 'vitest'

const fabricThemes = colourNames
  .map((name) => themes[name])
  .filter((theme) => theme.look === 'fabric')

describe('fabric dye colours', () => {
  it('takes every ring colour from the theme, light and dark', () => {
    expect(fabricThemes.length).toBeGreaterThan(0)

    for (const theme of fabricThemes) {
      const { ink, light, hot, extra, accent } = theme.inks

      expect(getDyeColours(theme)).toEqual([
        extra,
        light,
        hot,
        null,
        accent,
        light,
        theme.isDark ? ink : theme.kind[0].background,
      ])
    }
  })

  it('keeps the portrait inks after the ring colours', () => {
    for (const theme of fabricThemes) {
      const palette = getDyePalette(theme)

      expect(palette.ringCount).toBe(7)
      expect(palette.colours.slice(palette.ringCount)).toEqual(
        MARK_INKS.map((name) => theme.inks[name]),
      )
      expect(
        palette.shades.every((shade, index) =>
          palette.colours[index] ? Boolean(shade) : shade === null,
        ),
      ).toBe(true)
    }
  })
})

describe('getRingReach', () => {
  it('never goes down and ends at full reach', () => {
    const reach = 240
    let previous = getRingReach(reach, 0)

    expect(previous).toBe(0)

    for (let progress = 0.001; progress <= 1; progress += 0.001) {
      const current = getRingReach(reach, progress)

      expect(current).toBeGreaterThanOrEqual(previous)
      expect(current).toBeLessThanOrEqual(reach)
      previous = current
    }

    expect(getRingReach(reach, 1)).toBe(reach)
    expect(getRingReach(reach, 1.5)).toBe(reach)
  })
})
