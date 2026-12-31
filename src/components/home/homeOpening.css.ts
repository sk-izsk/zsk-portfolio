import { vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { style } from '@vanilla-extract/css'

export const opening = style({
  position: 'fixed',
  inset: 0,
  zIndex: 1000,
  display: 'none',
  selectors: {
    ':root[data-opening] &': { display: 'block' },
    ':root[data-opening="wait"] &': { background: vars.color.ground },
    ':root[data-look="fabric"][data-opening] &': { background: vars.color.ground },
  },
})

export const canvas = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
})

export const count = style({
  position: 'absolute',
  top: 14,
  right: GUTTER,
  fontWeight: 800,
  fontSize: 22,
  fontVariantNumeric: 'tabular-nums',
  color: vars.color.ink,
})
