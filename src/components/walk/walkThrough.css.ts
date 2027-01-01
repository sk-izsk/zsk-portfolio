import { room } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const walk = style({
  position: 'fixed',
  inset: 0,
  width: '100%',
  height: '100%',
  border: 0,
  background: 'transparent',
  overflow: 'hidden',
  pointerEvents: 'none',
})

export const panel = style({
  position: 'absolute',
  inset: 0,
  background: room,
  transformOrigin: '0 0',
})
