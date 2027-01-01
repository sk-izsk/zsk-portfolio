import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const screen = style({
  width: '100%',
  maxWidth: '1200px',
  marginInline: 'auto',
  paddingInline: '48px',
  paddingTop: 'clamp(36px, 5vw, 64px)',
  paddingBottom: 'clamp(72px, 8vw, 120px)',
  '@media': {
    '(max-width: 1024px)': {
      paddingInline: '32px',
    },
    [PHONE_QUERY]: {
      paddingInline: '20px',
    },
  },
})

export const homeScreen = style({
  width: '100%',
})

export const pageHeader = style({
  paddingBottom: 'clamp(28px, 3.5vw, 40px)',
  marginBottom: 'clamp(32px, 4vw, 48px)',
  borderBottom: `1px solid ${vars.color.border}`,
})

export const pageEyebrow = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  marginBottom: '12px',
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: vars.color.accent,
})

export const pageHeading = style({
  fontSize: 'clamp(34px, 5vw, 56px)',
  fontWeight: 700,
  letterSpacing: '-0.03em',
  lineHeight: 1.06,
  color: vars.color.ink,
})

export const screenState = style({
  minHeight: '40vh',
  fontFamily: vars.font.mono,
  fontSize: '14px',
  color: vars.color.inkMuted,
})
