import { themeModes, themes } from '@utils/theme'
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

describe.each(themeModes)('%s theme', (mode) => {
  const { color, kind } = themes[mode]

  it('meets WCAG AA contrast for all text and badge pairs', () => {
    const pairs = {
      'ground / ink': [color.ground, color.ink],
      'ground / inkSecondary': [color.ground, color.inkSecondary],
      'ground / inkMuted': [color.ground, color.inkMuted],
      'surface / ink': [color.surface, color.ink],
      'surface / inkSecondary': [color.surface, color.inkSecondary],
      'surface / inkMuted': [color.surface, color.inkMuted],
      'recessed / ink': [color.recessed, color.ink],
      'recessed / inkMuted': [color.recessed, color.inkMuted],
      'accent / onAccent': [color.accent, color.onAccent],
      'accentHover / onAccent': [color.accentHover, color.onAccent],
      'accentSoft / accentSoftInk': [color.accentSoft, color.accentSoftInk],
      'signal / onSignal': [color.signal, color.onSignal],
      'signalSoft / signalSoftInk': [color.signalSoft, color.signalSoftInk],
      'blueprint / onBlueprint': [color.blueprint, color.onBlueprint],
      'ground / accent': [color.ground, color.accent],
      'surface / accent': [color.surface, color.accent],
      'ground / signal': [color.ground, color.signal],
      'surface / signal': [color.surface, color.signal],
      'invertedBg / invertedInk': [color.invertedBg, color.invertedInk],
      'invertedBg / invertedMuted': [color.invertedBg, color.invertedMuted],
      'rig / onRig': [color.rig, color.onRig],
      'rig / rigMuted': [color.rig, color.rigMuted],
      ...Object.fromEntries(
        Object.entries(kind).map(([id, palette]) => [`kind ${id}`, [palette.bg, palette.text]]),
      ),
    }
    const failing = Object.entries(pairs)
      .map(
        ([name, [background, foreground]]) => [name, getContrast(background, foreground)] as const,
      )
      .filter(([, ratio]) => ratio < 4.5)

    expect(failing).toEqual([])
  })
})

it('uses the same default theme-color and storage key in index.html', () => {
  expect(html).toContain('portfolio-theme')
  expect(html).toContain(`<meta name="theme-color" content="${themes.light.color.ground}" />`)
  expect(html).toContain(themes.dark.color.ground)
})
