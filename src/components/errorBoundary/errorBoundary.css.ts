import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const errorScreen = style({
  display: 'grid',
  alignContent: 'center',
  justifyItems: 'start',
  gap: '20px',
  maxWidth: '760px',
  minHeight: '100dvh',
  margin: 'auto',
  padding: '24px',
})

export const errorDetails = style({
  maxWidth: '100%',
  maxHeight: '38dvh',
  padding: '16px',
  overflow: 'auto',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  fontFamily: vars.font.mono,
  fontSize: '13px',
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
})
