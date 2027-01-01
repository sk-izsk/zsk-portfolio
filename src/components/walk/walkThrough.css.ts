import { room } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const walk = style({
  position: 'fixed',
  inset: 0,
  zIndex: 60,
  pointerEvents: 'none',
})

export const panel = style({
  position: 'absolute',
  inset: 0,
  background: room,
  transformOrigin: '0 0',
})
