import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const track = style({
  position: 'relative',
  height: 12,
  margin: '8px 0 30px',
  background: vars.color.wallLow,
})

export const ball = style({
  position: 'absolute',
  top: -9,
  left: 0,
  width: 30,
  height: 30,
  borderRadius: '50%',
  background: vars.color.white,
})
