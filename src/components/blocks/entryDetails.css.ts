import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const excerpt = style({
  fontFamily: vars.font.display,
  fontSize: 'clamp(18px, 1.8vw, 22px)',
  fontWeight: 500,
  lineHeight: 1.38,
  letterSpacing: '-0.015em',
  color: vars.color.ink,
  textWrap: 'pretty',
})

export const description = style({
  marginTop: '16px',
  fontSize: '15.5px',
  lineHeight: 1.65,
  color: vars.color.inkSecondary,
})

export const highlights = style({
  display: 'grid',
  gap: '10px',
  marginTop: '22px',
  paddingLeft: '18px',
  listStyleType: 'disc',
  fontSize: '15px',
  lineHeight: 1.55,
  color: vars.color.inkSecondary,
})

export const tags = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
  marginTop: '24px',
  paddingTop: '18px',
  borderTop: `1px solid ${vars.color.border}`,
})

export const tagItem = style({
  padding: '3px 9px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.xs,
  backgroundColor: vars.color.ground,
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  color: vars.color.inkSecondary,
})

export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '12px 18px',
  marginTop: '24px',
})
