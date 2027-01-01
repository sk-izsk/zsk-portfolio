import { focusRing, vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const skipLink = style({
  vars: { [focusRing]: vars.color.white },
  position: 'fixed',
  top: 16,
  left: 16,
  zIndex: 100,
  padding: '10px 16px',
  background: vars.color.ink,
  color: vars.color.white,
  fontWeight: 600,
  transform: 'translateY(-200%)',
  ':focus': { transform: 'none' },
})
