import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const code = style({
  fontFamily: vars.font.mono,
  fontSize: '0.92em',
  overflowWrap: 'anywhere',
})

export const codeBlock = style({
  padding: '14px',
  border: `1px solid ${vars.color.rigBorder}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.rig,
  color: vars.color.onRig,
  fontFamily: vars.font.mono,
  fontSize: '0.92em',
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
})
