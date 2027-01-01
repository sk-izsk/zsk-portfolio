import { describe, expect, it } from 'vitest'
import { PALETTE } from '@utils/palette'
import html from '../../index.html?raw'

const luminance = (hex: string) => {
  const values = hex.match(/[\da-f]{2}/gi)?.map((pair) => parseInt(pair, 16) / 255) ?? []
  const channels = values.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  )

  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722
}

const contrast = (first: string, second: string) => {
  const [dark, light] = [luminance(first), luminance(second)].toSorted((a, b) => a - b)

  return (light + 0.05) / (dark + 0.05)
}

describe('Access Studies palette', () => {
  it('keeps body and link pairs readable', () => {
    expect(contrast(PALETTE.ink, PALETTE.bone)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(PALETTE.blue, PALETTE.bone)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(PALETTE.ink, PALETTE.acid)).toBeGreaterThanOrEqual(4.5)
  })

  it('uses one fixed set of theme tokens and a matching browser theme colour', () => {
    expect(html).toContain('<meta name="theme-color" content="#f8f7f2" />')
    expect(html).not.toContain('data-opening')
  })
})
