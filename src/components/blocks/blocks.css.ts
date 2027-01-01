import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const filterBar = style({
  display: 'grid',
  gap: '16px',
  padding: '18px 20px',
  marginBottom: '28px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  '@media': {
    [PHONE_QUERY]: {
      padding: '14px',
    },
  },
})

export const filterTopRow = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  gap: '12px',
  alignItems: 'end',
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const searchLabel = style({
  display: 'grid',
  gap: '6px',
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const searchWrap = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
})

export const searchIcon = style({
  position: 'absolute',
  left: '12px',
  color: vars.color.inkMuted,
  pointerEvents: 'none',
})

export const searchInput = style({
  width: '100%',
  minHeight: '42px',
  padding: '9px 40px 9px 38px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.ground,
  color: vars.color.ink,
  fontFamily: vars.font.body,
  fontSize: '15px',
  fontWeight: 400,
  selectors: {
    '&::placeholder': {
      color: vars.color.inkMuted,
    },
    '&:hover': {
      borderColor: vars.color.borderStrong,
    },
    '&:focus-visible': {
      borderColor: vars.color.accent,
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: '1px',
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      fontSize: '16px',
    },
  },
})

export const clearButton = style({
  position: 'absolute',
  right: '6px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '30px',
  height: '30px',
  border: 0,
  borderRadius: vars.radius.xs,
  backgroundColor: 'transparent',
  color: vars.color.inkMuted,
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.recessed,
      color: vars.color.ink,
    },
  },
})

export const matchCount = style({
  display: 'inline-flex',
  alignItems: 'center',
  height: '42px',
  paddingInline: '12px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.recessed,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  color: vars.color.inkSecondary,
  whiteSpace: 'nowrap',
})

export const kindRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
})

export const kindPill = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '7px',
  minHeight: '34px',
  paddingInline: '12px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.ground,
  color: vars.color.inkSecondary,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}, background-color ${vars.motion.fast} ${vars.motion.ease}, color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      borderColor: vars.color.borderStrong,
      color: vars.color.ink,
    },
    '&[aria-pressed="true"]': {
      backgroundColor: vars.color.ink,
      borderColor: vars.color.ink,
      color: vars.color.ground,
    },
  },
})

export const kindDot = style({
  width: '7px',
  height: '7px',
  borderRadius: vars.radius.pill,
  flexShrink: 0,
})

export const kindCount = style({
  opacity: 0.72,
  fontSize: '11px',
})

export const groupHeader = style({
  display: 'flex',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  gap: '12px',
  marginTop: '36px',
  marginBottom: '16px',
  paddingBottom: '10px',
  borderBottom: `1px solid ${vars.color.border}`,
})

export const groupTitle = style({
  fontFamily: vars.font.display,
  fontSize: 'clamp(20px, 2vw, 24px)',
  fontWeight: 600,
  letterSpacing: '-0.02em',
  color: vars.color.ink,
})

export const groupCount = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  color: vars.color.inkMuted,
})

export const empty = style({
  padding: '32px 24px',
  border: `1px dashed ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  fontFamily: vars.font.mono,
  fontSize: '14px',
  color: vars.color.inkMuted,
  textAlign: 'center',
})

export const projectGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '16px',
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const projectCard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  height: '100%',
  padding: '22px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  textDecoration: 'none',
  boxShadow: vars.color.shadowSm,
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}, transform ${vars.motion.fast} ${vars.motion.ease}, box-shadow ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      borderColor: vars.color.borderStrong,
      transform: 'translateY(-2px)',
      boxShadow: vars.color.shadowMd,
    },
  },
})

export const cardMeta = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
})

export const cardNote = style({
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  color: vars.color.inkMuted,
})

export const cardHeading = style({
  fontFamily: vars.font.display,
  fontSize: '20px',
  fontWeight: 600,
  letterSpacing: '-0.02em',
  lineHeight: 1.2,
  color: vars.color.ink,
})

export const cardSubtitle = style({
  marginTop: '3px',
  fontSize: '14px',
  fontWeight: 500,
  color: vars.color.inkMuted,
})

export const cardExcerpt = style({
  fontSize: '14.5px',
  lineHeight: 1.55,
  color: vars.color.inkSecondary,
  flex: 1,
})

export const cardTags = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '6px',
  paddingTop: '10px',
  borderTop: `1px solid ${vars.color.border}`,
})

export const tagChip = style({
  padding: '2px 7px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.xs,
  backgroundColor: vars.color.ground,
  fontFamily: vars.font.mono,
  fontSize: '11px',
  color: vars.color.inkSecondary,
})

export const demoIndicator = style({
  marginLeft: 'auto',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  padding: '2px 8px',
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.signalSoft,
  color: vars.color.signalSoftInk,
  fontFamily: vars.font.mono,
  fontSize: '10.5px',
  fontWeight: 500,
})
