import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const card = style({
  maxWidth: '620px',
  padding: 'clamp(28px, 4vw, 40px)',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  boxShadow: vars.color.shadowSm,
})

export const code = style({
  display: 'inline-block',
  marginBottom: '12px',
  padding: '4px 10px',
  borderRadius: vars.radius.xs,
  backgroundColor: vars.color.accentSoft,
  color: vars.color.accentSoftInk,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '0.06em',
})

export const message = style({
  fontSize: '17px',
  color: vars.color.inkSecondary,
  lineHeight: 1.55,
})

export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px',
  marginTop: '24px',
})
