import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const errorScreen = style({
  display: 'grid',
  alignContent: 'center',
  justifyItems: 'start',
  gap: 20,
  maxWidth: 760,
  minHeight: '100dvh',
  margin: 'auto',
  padding: 20,
})

export const errorDetails = style({
  maxWidth: '100%',
  maxHeight: '38dvh',
  padding: 16,
  overflow: 'auto',
  background: vars.color.paper,
  color: vars.color.text,
  fontFamily: vars.font.code,
  fontSize: 14,
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
})
