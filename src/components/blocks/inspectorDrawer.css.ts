import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

const slideFromRight = keyframes({
  from: { transform: 'translateX(100%)' },
  to: { transform: 'translateX(0)' },
})

const slideFromBottom = keyframes({
  from: { transform: 'translateY(100%)' },
  to: { transform: 'translateY(0)' },
})

const backdropFade = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
})

export const drawer = style({
  position: 'fixed',
  inset: '0 0 0 auto',
  zIndex: 70,
  width: 'min(100vw, 620px)',
  height: '100dvh',
  maxWidth: '100vw',
  maxHeight: '100dvh',
  margin: 0,
  padding: 0,
  border: 0,
  borderLeft: `1px solid ${vars.color.borderStrong}`,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  boxShadow: vars.color.shadowLg,
  overflow: 'hidden',
  selectors: {
    '&[open]': {
      display: 'flex',
      flexDirection: 'column',
      animation: `${slideFromRight} ${vars.motion.normal} ${vars.motion.ease}`,
    },
    '&::backdrop': {
      backgroundColor: vars.color.scrim,
      animation: `${backdropFade} ${vars.motion.fast} ${vars.motion.ease}`,
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      inset: 'auto 0 0 0',
      width: '100vw',
      height: '94dvh',
      borderLeft: 0,
      borderTop: `1px solid ${vars.color.borderStrong}`,
      borderTopLeftRadius: vars.radius.md,
      borderTopRightRadius: vars.radius.md,
      selectors: {
        '&[open]': {
          animation: `${slideFromBottom} ${vars.motion.normal} ${vars.motion.ease}`,
        },
      },
    },
  },
})

export const header = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  alignItems: 'start',
  gap: '16px',
  padding: '20px 24px',
  borderBottom: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.recessed,
  flexShrink: 0,
  '@media': {
    [PHONE_QUERY]: {
      padding: '16px 18px',
    },
  },
})

export const eyebrow = style({
  marginBottom: '6px',
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const title = style({
  fontFamily: vars.font.display,
  fontSize: 'clamp(22px, 2.4vw, 28px)',
  fontWeight: 700,
  letterSpacing: '-0.025em',
  lineHeight: 1.15,
  color: vars.color.ink,
})

export const closeButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
  minHeight: '36px',
  paddingInline: '12px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  selectors: {
    '&:hover': {
      borderColor: vars.color.borderStrong,
      backgroundColor: vars.color.ground,
    },
  },
})

export const body = style({
  flex: 1,
  overflowY: 'auto',
  padding: '24px',
  overscrollBehavior: 'contain',
  '@media': {
    [PHONE_QUERY]: {
      padding: '16px 18px',
    },
  },
})

export const footer = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '12px 16px',
  padding: '16px 24px',
  borderTop: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.ground,
  flexShrink: 0,
  '@media': {
    [PHONE_QUERY]: {
      padding: '14px 18px',
    },
  },
})
