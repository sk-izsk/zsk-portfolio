import { focusRing, vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { globalStyle, style } from '@vanilla-extract/css'

export const footer = style({
  vars: { [focusRing]: vars.color.white },
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0 28px',
  // Room at the bottom for the old floating Ask AI button and the phone's home bar.
  padding: `24px ${GUTTER} calc(100px + env(safe-area-inset-bottom))`,
  background: vars.color.ink,
  color: vars.color.white,
  fontWeight: 600,
})

globalStyle(`${footer} a`, {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 44,
})

export const footerName = style({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 44,
  marginRight: 'auto',
})
