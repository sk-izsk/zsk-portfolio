import { palette } from '@styles/theme.css'
import { describe, expect, it } from 'vitest'
import html from '../../index.html?raw'

const getLuminance = (hex: string) => {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255

    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

const getContrast = (first: string, second: string) => {
  const [dark, light] = [getLuminance(first), getLuminance(second)].toSorted((a, b) => a - b)

  return (light + 0.05) / (dark + 0.05)
}

describe('palette', () => {
  const { color, room, light } = palette

  it('has text that is easy to read everywhere', () => {
    const pairs = {
      wall: [color.wall, color.ink],
      white: [color.white, color.ink],
      ink: [color.ink, color.white],
      ...Object.fromEntries(
        Object.entries(room).map(([name, value]) => [`room ${name}`, [value, color.ink]]),
      ),
      ...Object.fromEntries(
        Object.entries(light).map(([name, value]) => [`light ${name}`, [value, color.ink]]),
      ),
    }
    const tooWeak = Object.entries(pairs)
      .map(([part, [background, text]]) => [part, getContrast(background, text)] as const)
      .filter(([, contrast]) => contrast < 4.5)

    expect(tooWeak).toEqual([])
  })

  it('starts with the wall colour in the browser bar', () => {
    expect(html).toContain(`<meta name="theme-color" content="${color.wall}" />`)
  })
})
