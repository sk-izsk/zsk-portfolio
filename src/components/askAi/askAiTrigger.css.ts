import { TRIGGER_OFFSET } from '@styles/layout.css'
import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

const teaserIn = keyframes({
  from: { opacity: 0, transform: 'translateY(8px)' },
  to: { opacity: 1, transform: 'translateY(0)' },
})

export const triggerWrap = style({
  position: 'fixed',
  right: `${TRIGGER_OFFSET}px`,
  bottom: `${TRIGGER_OFFSET}px`,
  zIndex: 55,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: '10px',
  transition: `transform ${vars.motion.normal} ${vars.motion.ease}, opacity ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&[data-open]': {
      opacity: 0,
      pointerEvents: 'none',
      transform: 'translateY(12px)',
    },
    '&[data-hidden]': {
      opacity: 0,
      pointerEvents: 'none',
      transform: 'translateY(12px)',
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      right: '14px',
      bottom: '14px',
    },
  },
})

export const teaser = style({
  maxWidth: '280px',
  padding: '10px 14px',
  border: `1px solid ${vars.color.borderStrong}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  fontSize: '13px',
  fontWeight: 500,
  lineHeight: 1.4,
  textAlign: 'left',
  boxShadow: vars.color.shadowMd,
  animation: `${teaserIn} ${vars.motion.normal} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      borderColor: vars.color.accent,
      color: vars.color.accent,
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      display: 'none',
    },
  },
})

export const trigger = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  minHeight: '46px',
  paddingInline: '18px',
  border: `1px solid ${vars.color.ink}`,
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.ink,
  color: vars.color.ground,
  fontFamily: vars.font.mono,
  fontSize: '13px',
  fontWeight: 600,
  letterSpacing: '0.01em',
  boxShadow: vars.color.shadowMd,
  transition: `background-color ${vars.motion.fast} ${vars.motion.ease}, border-color ${vars.motion.fast} ${vars.motion.ease}, transform ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.accent,
      borderColor: vars.color.accent,
      color: vars.color.onAccent,
      transform: 'translateY(-1px)',
    },
    '&:active': {
      transform: 'translateY(0)',
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      minHeight: '40px',
      paddingInline: '14px',
      fontSize: '12px',
    },
  },
})

export const triggerLabel = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '7px',
})
