import { vars } from '@styles/theme.css'
import { keyframes, style } from '@vanilla-extract/css'

const slideIn = keyframes({
  from: { transform: 'translateX(100%)', opacity: 0.9 },
  to: { transform: 'translateX(0)', opacity: 1 },
})

const fadeIn = keyframes({
  from: { opacity: 0 },
  to: { opacity: 1 },
})

export const menu = style({
  position: 'fixed',
  inset: '0 0 0 auto',
  width: 'min(100vw, 380px)',
  height: '100dvh',
  maxWidth: '100vw',
  maxHeight: '100dvh',
  margin: 0,
  padding: '20px',
  border: 0,
  borderLeft: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.ground,
  color: vars.color.ink,
  boxShadow: vars.color.shadowLg,
  overflowY: 'auto',
  selectors: {
    '&[open]': {
      display: 'flex',
      flexDirection: 'column',
      animation: `${slideIn} ${vars.motion.normal} ${vars.motion.ease}`,
    },
    '&::backdrop': {
      backgroundColor: vars.color.scrim,
      animation: `${fadeIn} ${vars.motion.fast} ${vars.motion.ease}`,
    },
  },
})

export const menuTop = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingBottom: '16px',
  borderBottom: `1px solid ${vars.color.border}`,
})

export const menuTitle = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const closeButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
  minHeight: '38px',
  paddingInline: '12px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
})

export const menuNav = style({
  display: 'flex',
  flexDirection: 'column',
  marginTop: '12px',
  borderBottom: `1px solid ${vars.color.border}`,
  paddingBottom: '12px',
})

export const menuLink = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  minHeight: '48px',
  paddingInline: '8px',
  borderRadius: vars.radius.sm,
  fontFamily: vars.font.display,
  fontSize: '20px',
  fontWeight: 600,
  letterSpacing: '-0.02em',
  textDecoration: 'none',
  color: vars.color.inkSecondary,
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.recessed,
      color: vars.color.ink,
    },
    '&[aria-current="page"]': {
      backgroundColor: vars.color.accentSoft,
      color: vars.color.accentSoftInk,
    },
  },
})

export const menuControls = style({
  display: 'grid',
  gap: '12px',
  marginTop: '20px',
})

export const menuRow = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '10px',
})

export const menuAction = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  minHeight: '44px',
  paddingInline: '14px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      borderColor: vars.color.borderStrong,
      backgroundColor: vars.color.recessed,
    },
  },
})

export const menuPrimaryAction = style([
  menuAction,
  {
    backgroundColor: vars.color.ink,
    borderColor: vars.color.ink,
    color: vars.color.ground,
    selectors: {
      '&:hover': {
        backgroundColor: vars.color.accent,
        borderColor: vars.color.accent,
        color: vars.color.onAccent,
      },
    },
  },
])

export const menuAccentAction = style([
  menuAction,
  {
    backgroundColor: vars.color.accentSoft,
    borderColor: vars.color.accent,
    color: vars.color.accentSoftInk,
    selectors: {
      '&:hover': {
        backgroundColor: vars.color.accent,
        borderColor: vars.color.accent,
        color: vars.color.onAccent,
      },
    },
  },
])
