import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const errorBox = style({
  minHeight: 170,
  padding: 20,
  background: vars.color.white,
  color: vars.color.ink,
  overflowWrap: 'anywhere',
})

export const rawLog = style({
  fontFamily: vars.font.code,
  fontSize: 14,
  lineHeight: 1.6,
  whiteSpace: 'pre-wrap',
})

export const errorTitle = style({
  display: 'block',
  marginBottom: 8,
  fontSize: 24,
  fontWeight: 500,
  letterSpacing: '-0.02em',
  lineHeight: 1.15,
})
