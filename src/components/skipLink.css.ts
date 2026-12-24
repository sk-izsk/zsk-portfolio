import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const skipLink = style({
  position: 'fixed',
  top: 16,
  left: 16,
  zIndex: 20,
  padding: '10px 16px',
  background: vars.color.ink,
  color: vars.color.onInk,
  fontWeight: 800,
  transform: 'translateY(-200%)',
  ':focus': { transform: 'none' },
})
