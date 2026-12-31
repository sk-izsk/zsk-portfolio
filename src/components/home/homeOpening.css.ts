import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const opening = style({
  position: 'fixed',
  inset: 0,
  zIndex: 1000,
  display: 'none',
  selectors: {
    ':root[data-opening] &': { display: 'block' },
    ':root[data-look="fabric"][data-opening] &': { background: vars.color.ground },
  },
})

export const canvas = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
})
