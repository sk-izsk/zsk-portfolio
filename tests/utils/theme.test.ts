import { colourNames, themes } from '@utils/theme'
import { describe, expect, it } from 'vitest'
import html from '../../index.html?raw'

const getLuminance = (hex: string) => {
  const digits = hex.length === 4 ? hex.replace(/[^#]/g, '$&$&') : hex
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(digits.slice(start, start + 2), 16) / 255

    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

const getContrast = (first: string, second: string) => {
  const [dark, light] = [getLuminance(first), getLuminance(second)].toSorted((a, b) => a - b)

  return (light + 0.05) / (dark + 0.05)
}

describe.each(colourNames)('%s', (name) => {
  const { color, kind, cloths } = themes[name]

  it('has text that is easy to read everywhere', () => {
    const pairs = {
      page: [color.ground, color.ink],
      button: [color.ink, color.onInk],
      card: [color.paper, color.text],
      soft: [color.soft, color.text],
      hover: [color.hot, color.onHot],
      demo: [color.rig, color.onRig],
      demoButton: [color.tint, color.deep],
      demoChip: [color.ring, '#fff'],
      ...Object.fromEntries(
        Object.entries(kind).map(([id, { background, text }]) => [
          `kind ${id}`,
          [background, text],
        ]),
      ),
    }
    const tooWeak = Object.entries(pairs)
      .map(([part, [background, text]]) => [part, getContrast(background, text)] as const)
      .filter(([, contrast]) => contrast < 4.5)

    expect(tooWeak).toEqual([])
  })

  // The names on the cloths are huge, so they need less.
  it('has names on the clothesline that can be read', () => {
    const tooWeak = cloths.filter(({ cloth, print }) => getContrast(cloth, print) < 3)

    expect(tooWeak).toEqual([])
  })
})

it('starts with the same colours before and after the scripts load', () => {
  expect(html).toContain("paper: isDark ? 'cherry' : 'pink', fabric: isDark ? 'navy' : 'sky'")
  expect(html).toContain(`<meta name="theme-color" content="${themes.pink.color.ground}" />`)
})
