import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const bar = style({
  position: 'sticky',
  top: 0,
  zIndex: 40,
  width: '100%',
  height: '60px',
  borderBottom: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.topbarBg,
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
})

export const barInner = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px',
  height: '100%',
  width: '100%',
  maxWidth: '1200px',
  marginInline: 'auto',
  paddingInline: '48px',
  '@media': {
    '(max-width: 1024px)': {
      paddingInline: '32px',
    },
    [PHONE_QUERY]: {
      paddingInline: '20px',
    },
  },
})

export const brand = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '10px',
  textDecoration: 'none',
  color: vars.color.ink,
  fontFamily: vars.font.display,
  fontSize: '16px',
  fontWeight: 700,
  letterSpacing: '-0.02em',
  whiteSpace: 'nowrap',
  flexShrink: 0,
  selectors: {
    '&:hover': {
      color: vars.color.accent,
    },
  },
})

export const statusDot = style({
  width: '7px',
  height: '7px',
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.signal,
  flexShrink: 0,
})

export const wideOnly = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '24px',
  flex: 1,
  minWidth: 0,
  '@media': {
    [NARROW_QUERY]: {
      display: 'none',
    },
  },
})

export const nav = style({
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  marginInline: 'auto',
})

export const navLink = style({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  height: '60px',
  paddingInline: '12px',
  fontFamily: vars.font.body,
  fontSize: '14px',
  fontWeight: 500,
  color: vars.color.inkSecondary,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  transition: `color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      color: vars.color.ink,
    },
    '&[aria-current="page"]': {
      color: vars.color.ink,
      fontWeight: 600,
    },
    '&[aria-current="page"]::after': {
      content: '""',
      position: 'absolute',
      left: '12px',
      right: '12px',
      bottom: '-1px',
      height: '2px',
      backgroundColor: vars.color.accent,
    },
  },
})

export const navIndex = style({
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  color: vars.color.inkMuted,
})

export const controls = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flexShrink: 0,
})

export const askButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  minHeight: '34px',
  paddingInline: '12px',
  border: `1px solid ${vars.color.accent}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.accentSoft,
  color: vars.color.accentSoftInk,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  whiteSpace: 'nowrap',
  transition: `background-color ${vars.motion.fast} ${vars.motion.ease}, color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.accent,
      color: vars.color.onAccent,
    },
  },
})

export const iconButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
  minWidth: '34px',
  minHeight: '34px',
  paddingInline: '8px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}, background-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      borderColor: vars.color.borderStrong,
      backgroundColor: vars.color.recessed,
    },
  },
})

export const mobileControls = style({
  display: 'none',
  alignItems: 'center',
  gap: '8px',
  '@media': {
    [NARROW_QUERY]: {
      display: 'flex',
    },
  },
})

export const menuButton = style({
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
  selectors: {
    '&:hover': {
      borderColor: vars.color.borderStrong,
    },
  },
})
