import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const layoutGrid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.15fr)',
  gap: 'clamp(24px, 4vw, 48px)',
  alignItems: 'start',
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const specCard = style({
  display: 'grid',
  gap: '20px',
  padding: 'clamp(24px, 3.5vw, 32px)',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  boxShadow: vars.color.shadowSm,
})

export const specEyebrow = style({
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  fontWeight: 500,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  color: vars.color.accent,
})

export const availabilityLine = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  padding: '5px 10px',
  width: 'fit-content',
  border: `1px solid ${vars.color.signal}`,
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.signalSoft,
  color: vars.color.signalSoftInk,
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  fontWeight: 500,
})

export const mail = style({
  display: 'inline-block',
  width: 'fit-content',
  maxWidth: '100%',
  fontFamily: vars.font.display,
  fontSize: 'clamp(20px, 2.2vw, 26px)',
  fontWeight: 700,
  letterSpacing: '-0.02em',
  lineHeight: 1.2,
  color: vars.color.ink,
  overflowWrap: 'anywhere',
  textDecoration: 'underline',
  textDecorationColor: vars.color.borderStrong,
  selectors: {
    '&:hover': {
      color: vars.color.accent,
      textDecorationColor: vars.color.accent,
    },
  },
})

export const actionRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
})

export const socialSection = style({
  paddingTop: '18px',
  borderTop: `1px solid ${vars.color.border}`,
  display: 'grid',
  gap: '12px',
})

export const socialLabel = style({
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const socialGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '8px',
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: '1fr',
    },
  },
})

export const socialLink = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
  padding: '10px 12px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.ground,
  color: vars.color.ink,
  fontSize: '14px',
  fontWeight: 500,
  textDecoration: 'none',
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}, background-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      borderColor: vars.color.accent,
      backgroundColor: vars.color.accentSoft,
      color: vars.color.accentSoftInk,
    },
  },
})

export const socialHandle = style({
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  color: vars.color.inkMuted,
})

export const formCard = style({
  display: 'grid',
  gap: '20px',
  padding: 'clamp(24px, 3.5vw, 32px)',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  boxShadow: vars.color.shadowSm,
})

export const formHeader = style({
  display: 'grid',
  gap: '8px',
})

export const formIntro = style({
  fontSize: '15px',
  lineHeight: 1.55,
  color: vars.color.inkSecondary,
})

export const form = style({
  display: 'grid',
  gap: '18px',
})

export const label = style({
  display: 'block',
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  color: vars.color.inkSecondary,
})

export const error = style({
  display: 'block',
  marginTop: '6px',
  fontSize: '13.5px',
  fontWeight: 500,
  color: vars.color.accent,
})

export const statusText = style({
  fontSize: '14.5px',
  lineHeight: 1.5,
  color: vars.color.inkSecondary,
})
