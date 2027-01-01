import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

const flashFade = keyframes({
  from: { opacity: 0.9 },
  to: { opacity: 0 },
})

export const fixes = style({
  display: 'grid',
  gap: '12px',
})

export const fix = style({
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  overflow: 'hidden',
  scrollMarginTop: '76px',
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&[open]': {
      borderColor: vars.color.borderStrong,
      boxShadow: vars.color.shadowSm,
    },
  },
})

export const fixSummary = style({
  listStyle: 'none',
  display: 'grid',
  gridTemplateColumns: '36px minmax(0, 1fr) auto 24px',
  alignItems: 'center',
  gap: '10px 14px',
  padding: '18px 20px',
  cursor: 'pointer',
  selectors: {
    '&::-webkit-details-marker': {
      display: 'none',
    },
    '&:hover': {
      backgroundColor: vars.color.recessed,
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: '28px minmax(0, 1fr) 20px',
      padding: '14px 16px',
    },
  },
})

export const fixIndex = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 600,
  color: vars.color.accent,
})

export const fixTitle = style({
  fontFamily: vars.font.display,
  fontSize: 'clamp(17px, 1.8vw, 20px)',
  fontWeight: 600,
  letterSpacing: '-0.015em',
  color: vars.color.ink,
})

export const fixResult = style({
  padding: '3px 9px',
  borderRadius: vars.radius.xs,
  backgroundColor: vars.color.signalSoft,
  color: vars.color.signalSoftInk,
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  fontWeight: 500,
  '@media': {
    [PHONE_QUERY]: {
      gridColumn: '2 / 4',
      justifySelf: 'start',
    },
  },
})

export const fixChevron = style({
  color: vars.color.inkMuted,
  transition: `transform ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    'details[open] &': {
      transform: 'rotate(180deg)',
      color: vars.color.ink,
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      gridRow: '1',
      gridColumn: '3',
    },
  },
})

export const fixBody = style({
  display: 'grid',
  gap: '20px',
  padding: '20px',
  borderTop: `1px solid ${vars.color.border}`,
  '@media': {
    [PHONE_QUERY]: {
      padding: '16px',
    },
  },
})

export const fixText = style({
  display: 'grid',
  gap: '8px',
  maxWidth: '72ch',
  fontSize: '15px',
  lineHeight: 1.6,
  color: vars.color.inkSecondary,
})

export const rig = style({
  display: 'grid',
  gap: '16px',
  padding: '20px',
  border: `1px solid ${vars.color.rigBorder}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.rig,
  color: vars.color.onRig,
  '@media': {
    [PHONE_QUERY]: {
      padding: '14px',
    },
  },
})

export const pair = style({
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '20px',
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const reading = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  paddingBottom: '10px',
  borderBottom: `1px solid ${vars.color.rigBorder}`,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  color: vars.color.rigMuted,
})

export const readingValue = style({
  fontFamily: vars.font.mono,
  fontSize: '20px',
  fontWeight: 600,
  color: vars.color.onRig,
})

export const fields = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '10px',
  marginTop: '12px',
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const field = style({
  position: 'relative',
  display: 'grid',
  gap: '4px',
})

export const fieldLabel = style({
  fontFamily: vars.font.mono,
  fontSize: '11px',
  color: vars.color.rigMuted,
})

export const fieldInput = style({
  width: '100%',
  padding: '8px 10px',
  border: `1px solid ${vars.color.rigBorder}`,
  borderRadius: vars.radius.xs,
  backgroundColor: '#1E232B',
  color: '#F2EFE9',
  fontFamily: vars.font.mono,
  fontSize: '13px',
  selectors: {
    '&:focus-visible': {
      borderColor: '#F26D44',
      outline: '2px solid #F26D44',
      outlineOffset: '1px',
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      fontSize: '16px',
    },
  },
})

const flashBase = style({
  position: 'absolute',
  inset: '-2px',
  borderRadius: vars.radius.xs,
  pointerEvents: 'none',
  animation: `${flashFade} 480ms ease-out forwards`,
})

export const flash = style([
  flashBase,
  {
    border: '2px solid #F26D44',
    backgroundColor: 'rgba(242, 109, 68, 0.24)',
  },
])

export const softFlash = style([
  flashBase,
  {
    border: '2px solid #34C77B',
    backgroundColor: 'rgba(52, 199, 123, 0.2)',
  },
])

export const chips = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
})

export const chip = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '36px',
  paddingInline: '14px',
  border: `1px solid ${vars.color.rigBorder}`,
  borderRadius: vars.radius.sm,
  backgroundColor: '#1E232B',
  color: '#F2EFE9',
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  transition: `background-color ${vars.motion.fast} ${vars.motion.ease}, border-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover:not(:disabled)': {
      borderColor: '#F26D44',
    },
    '&[aria-pressed="true"]': {
      backgroundColor: '#F2EFE9',
      borderColor: '#F2EFE9',
      color: '#111316',
    },
    '&:disabled': {
      opacity: 0.45,
      cursor: 'not-allowed',
    },
  },
})

export const chipLabel = style({
  display: 'inline-block',
})

export const swatch = style({
  width: '38px',
  height: '38px',
  borderRadius: vars.radius.sm,
  border: '2px solid rgba(255, 255, 255, 0.3)',
  selectors: {
    '&:hover': {
      borderColor: '#FFFFFF',
    },
  },
})

export const apps = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '12px',
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const app = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '14px',
  border: `1px solid ${vars.color.rigBorder}`,
  borderRadius: vars.radius.sm,
  backgroundColor: '#1E232B',
  fontFamily: vars.font.mono,
  fontSize: '12px',
})

export const appButton = style({
  padding: '6px 12px',
  borderRadius: vars.radius.xs,
  color: '#FFFFFF',
  fontFamily: vars.font.body,
  fontSize: '13px',
  fontWeight: 600,
  transition: `background-color ${vars.motion.fast} ${vars.motion.ease}`,
})

export const note = style({
  fontFamily: vars.font.mono,
  fontSize: '13px',
  color: vars.color.rigMuted,
})

// Upload freeze meter
export const track = style({
  position: 'relative',
  height: '44px',
  border: `1px solid ${vars.color.rigBorder}`,
  borderRadius: vars.radius.sm,
  backgroundColor: '#1E232B',
  overflow: 'hidden',
})

export const ball = style({
  position: 'absolute',
  top: '10px',
  left: '12px',
  width: '22px',
  height: '22px',
  borderRadius: vars.radius.pill,
  backgroundColor: '#F26D44',
})

// Virtualized table
export const list = style({
  position: 'relative',
  overflowY: 'auto',
  border: `1px solid ${vars.color.rigBorder}`,
  borderRadius: vars.radius.sm,
  backgroundColor: '#1E232B',
})

export const listRow = style({
  position: 'absolute',
  left: 0,
  right: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  paddingInline: '14px',
  borderBottom: `1px solid ${vars.color.rigBorder}`,
  fontFamily: vars.font.mono,
  fontSize: '13px',
  color: '#F2EFE9',
})

// Session dial
export const session = style({
  gridTemplateColumns: '160px minmax(0, 1fr)',
  alignItems: 'center',
  gap: '24px',
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      justifyItems: 'center',
      textAlign: 'center',
    },
  },
})

export const dial = style({
  width: '148px',
  height: '148px',
})

export const dialTrack = style({
  fill: 'none',
  stroke: '#2B3038',
  strokeWidth: '10',
})

export const dialArc = style({
  fill: 'none',
  stroke: '#34C77B',
  strokeWidth: '10',
  strokeLinecap: 'round',
  transition: 'stroke-dashoffset 120ms linear, stroke 200ms ease',
})

export const dialArcLow = style({
  stroke: '#F26D44',
})

export const dialText = style({
  fill: '#F2EFE9',
  fontFamily: vars.font.mono,
  fontSize: '40px',
  fontWeight: 600,
})

export const state = style({
  fontFamily: vars.font.display,
  fontSize: '22px',
  fontWeight: 600,
  color: '#F2EFE9',
})

export const lightButton = style({
  marginTop: '12px',
  padding: '9px 16px',
  border: '1px solid #F2EFE9',
  borderRadius: vars.radius.sm,
  backgroundColor: '#F2EFE9',
  color: '#111316',
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 600,
})

// Emails
export const emails = style({
  display: 'grid',
  alignContent: 'start',
  gap: '10px',
})

export const emailsTitle = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  color: vars.color.rigMuted,
  paddingBottom: '6px',
  borderBottom: `1px solid ${vars.color.rigBorder}`,
})

export const email = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  alignItems: 'center',
  gap: '8px',
})

export const emailText = style({
  padding: '8px 10px',
  border: `1px solid ${vars.color.rigBorder}`,
  borderRadius: vars.radius.xs,
  backgroundColor: '#1E232B',
  color: '#F2EFE9',
  fontFamily: vars.font.mono,
  fontSize: '13px',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
})

export const emailDelete = style({
  minHeight: '34px',
  paddingInline: '10px',
  border: `1px solid ${vars.color.rigBorder}`,
  borderRadius: vars.radius.xs,
  backgroundColor: 'transparent',
  color: '#FF9878',
  fontFamily: vars.font.mono,
  fontSize: '12px',
  selectors: {
    '&:hover': {
      backgroundColor: '#2E1A15',
      borderColor: '#F26D44',
    },
  },
})

// Error log viewer
export const errorBox = style({
  padding: '16px',
  border: `1px solid ${vars.color.rigBorder}`,
  borderRadius: vars.radius.sm,
  backgroundColor: '#1E232B',
  minHeight: '96px',
  display: 'grid',
  alignContent: 'center',
  gap: '6px',
})

export const rawLog = style({
  fontFamily: vars.font.mono,
  fontSize: '12.5px',
  lineHeight: 1.55,
  color: '#FF9B7D',
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
})

export const errorTitle = style({
  fontFamily: vars.font.display,
  fontSize: '17px',
  fontWeight: 600,
  color: '#63E29F',
})
