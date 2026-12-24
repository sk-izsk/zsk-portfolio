import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const code = style({
  fontFamily: vars.font.code,
  fontSize: '0.92em',
  overflowWrap: 'anywhere',
})

export const codeBlock = style({
  padding: 14,
  background: vars.color.rig,
  color: vars.color.onRig,
  fontFamily: vars.font.code,
  fontSize: '0.92em',
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
})
