import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY, REDUCED_MOTION_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

const pulseDash = keyframes({
  from: { strokeDashoffset: '28' },
  to: { strokeDashoffset: '0' },
})

const statusPulse = keyframes({
  '0%, 100%': { opacity: 1 },
  '50%': { opacity: 0.45 },
})

export const section = style({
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

export const heroSection = style([
  section,
  {
    paddingTop: 'clamp(36px, 5vw, 68px)',
    paddingBottom: 'clamp(40px, 5vw, 64px)',
  },
])

export const heroGrid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.95fr)',
  gap: 'clamp(32px, 5vw, 64px)',
  alignItems: 'center',
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const heroLeft = style({
  display: 'grid',
  alignContent: 'start',
  gap: '20px',
})

export const telemetryRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '10px 16px',
})

export const telemetryText = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const availabilityPill = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '7px',
  padding: '4px 10px',
  border: `1px solid ${vars.color.signal}`,
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.signalSoft,
  color: vars.color.signalSoftInk,
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.03em',
})

export const availabilityDot = style({
  width: '7px',
  height: '7px',
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.signal,
  animation: `${statusPulse} 2.6s ease-in-out infinite`,
  '@media': {
    [REDUCED_MOTION_QUERY]: {
      animation: 'none',
    },
  },
})

export const heroHeading = style({
  display: 'grid',
  gap: '6px',
  fontFamily: vars.font.display,
  fontSize: 'clamp(36px, 5vw, 60px)',
  fontWeight: 700,
  letterSpacing: '-0.035em',
  lineHeight: 1.02,
  color: vars.color.ink,
})

export const heroRole = style({
  fontFamily: vars.font.mono,
  fontSize: 'clamp(14px, 1.4vw, 17px)',
  fontWeight: 500,
  letterSpacing: '0.01em',
  color: vars.color.accent,
})

export const heroIntro = style({
  maxWidth: '50ch',
  fontSize: 'clamp(17px, 1.5vw, 19px)',
  lineHeight: 1.55,
  color: vars.color.inkSecondary,
  textWrap: 'pretty',
})

export const heroActions = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '12px',
  paddingTop: '4px',
})

export const heroEmailRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '12px',
  paddingTop: '4px',
  fontFamily: vars.font.mono,
  fontSize: '13px',
  color: vars.color.inkMuted,
})

export const heroEmailLink = style({
  color: vars.color.ink,
  textDecoration: 'underline',
  textDecorationColor: vars.color.borderStrong,
  selectors: {
    '&:hover': {
      color: vars.color.accent,
      textDecorationColor: vars.color.accent,
    },
  },
})

// Architecture schematic panel
export const schematicFrame = style({
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  boxShadow: vars.color.shadowMd,
  overflow: 'hidden',
})

export const schematicHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '10px 16px',
  borderBottom: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.recessed,
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const schematicBody = style({
  position: 'relative',
  padding: '16px',
})

export const schematicBus = style({
  width: '100%',
  height: '28px',
  display: 'block',
  marginBottom: '4px',
})

export const busTrace = style({
  stroke: vars.color.border,
  strokeWidth: '1.5',
  fill: 'none',
})

export const busPulse = style({
  stroke: vars.color.accent,
  strokeWidth: '1.5',
  strokeDasharray: '6 22',
  fill: 'none',
  animation: `${pulseDash} 2.8s linear infinite`,
  '@media': {
    [REDUCED_MOTION_QUERY]: {
      animation: 'none',
      strokeDasharray: 'none',
    },
  },
})

export const schematicLayers = style({
  display: 'grid',
  gap: '8px',
})

export const layerButton = style({
  display: 'grid',
  gridTemplateColumns: '32px minmax(0, 1fr) auto',
  alignItems: 'center',
  gap: '12px',
  width: '100%',
  padding: '12px 14px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.ground,
  color: vars.color.ink,
  textAlign: 'left',
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}, background-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      borderColor: vars.color.borderStrong,
    },
    '&[aria-pressed="true"]': {
      borderColor: vars.color.accent,
      backgroundColor: vars.color.accentSoft,
      color: vars.color.accentSoftInk,
    },
  },
})

export const layerNum = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 600,
  color: vars.color.accent,
  selectors: {
    '[aria-pressed="true"] &': {
      color: vars.color.accentSoftInk,
    },
  },
})

export const layerInfo = style({
  display: 'grid',
  gap: '2px',
})

export const layerTitle = style({
  fontFamily: vars.font.display,
  fontSize: '15px',
  fontWeight: 600,
  letterSpacing: '-0.01em',
  color: vars.color.ink,
})

export const layerStack = style({
  fontFamily: vars.font.mono,
  fontSize: '11px',
  color: vars.color.inkMuted,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
})

export const layerSignal = style({
  width: '8px',
  height: '8px',
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.border,
  selectors: {
    '[aria-pressed="true"] &': {
      backgroundColor: vars.color.accent,
    },
  },
})

export const readoutTray = style({
  padding: '14px 16px',
  borderTop: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.recessed,
  display: 'grid',
  gap: '8px',
})

export const readoutHeader = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const readoutText = style({
  fontSize: '13.5px',
  lineHeight: 1.5,
  color: vars.color.inkSecondary,
})

export const readoutLinks = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px 16px',
  fontFamily: vars.font.mono,
  fontSize: '12px',
})

export const readoutLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  color: vars.color.accent,
  fontWeight: 500,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      textDecoration: 'underline',
    },
  },
})

// Impact metric strip
export const impactBand = style({
  borderBlock: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.surface,
})

export const impactGrid = style([
  section,
  {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    paddingBlock: '0',
    '@media': {
      [NARROW_QUERY]: {
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      },
      [PHONE_QUERY]: {
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      },
    },
  },
])

export const metricCell = style({
  display: 'grid',
  gap: '4px',
  paddingBlock: '24px',
  paddingInline: '20px',
  borderLeft: `1px solid ${vars.color.border}`,
  selectors: {
    '&:first-child': {
      borderLeft: 'none',
      paddingLeft: 0,
    },
  },
  '@media': {
    [NARROW_QUERY]: {
      paddingInline: '16px',
      borderBottom: `1px solid ${vars.color.border}`,
      selectors: {
        '&:nth-child(odd)': {
          borderLeft: 'none',
          paddingLeft: 0,
        },
        '&:nth-last-child(-n+2)': {
          borderBottom: 'none',
        },
      },
    },
  },
})

export const metricValue = style({
  fontFamily: vars.font.display,
  fontSize: 'clamp(28px, 3vw, 40px)',
  fontWeight: 700,
  letterSpacing: '-0.03em',
  lineHeight: 1.05,
  color: vars.color.ink,
})

export const metricLabel = style({
  fontSize: '13.5px',
  fontWeight: 500,
  color: vars.color.inkSecondary,
  lineHeight: 1.35,
})

export const metricNote = style({
  fontFamily: vars.font.mono,
  fontSize: '11px',
  color: vars.color.inkMuted,
})

// Shared section header
export const homeBlock = style([
  section,
  {
    paddingTop: 'clamp(56px, 7vw, 88px)',
  },
])

export const sectionHead = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: '12px 24px',
  marginBottom: '28px',
})

export const sectionTitleGroup = style({
  display: 'grid',
  gap: '8px',
})

export const sectionEyebrow = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: vars.color.accent,
})

export const sectionLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  fontFamily: vars.font.mono,
  fontSize: '13px',
  fontWeight: 500,
  color: vars.color.ink,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      color: vars.color.accent,
      textDecoration: 'underline',
    },
  },
})

// Featured work 4-card grid
export const workGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '20px',
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const workCard = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  padding: '24px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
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

export const workCardMeta = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '8px',
})

export const workCardMetaLeft = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '8px',
})

export const monoMeta = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  color: vars.color.inkMuted,
})

export const workCardTitle = style({
  fontFamily: vars.font.display,
  fontSize: '21px',
  fontWeight: 600,
  letterSpacing: '-0.02em',
  lineHeight: 1.2,
  color: vars.color.ink,
})

export const workCardLink = style({
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      color: vars.color.accent,
    },
  },
})

export const workCardSubtitle = style({
  fontSize: '14px',
  fontWeight: 500,
  color: vars.color.inkMuted,
})

export const workCardExcerpt = style({
  fontSize: '15px',
  lineHeight: 1.55,
  color: vars.color.inkSecondary,
  flex: 1,
})

export const tagRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
})

export const tagPill = style({
  padding: '2px 8px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.xs,
  backgroundColor: vars.color.ground,
  fontFamily: vars.font.mono,
  fontSize: '11px',
  color: vars.color.inkSecondary,
})

export const workCardFooter = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
  paddingTop: '12px',
  borderTop: `1px solid ${vars.color.border}`,
})

export const demoPill = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '5px',
  padding: '3px 9px',
  border: `1px solid ${vars.color.signal}`,
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.signalSoft,
  color: vars.color.signalSoftInk,
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.signal,
      color: vars.color.onSignal,
    },
  },
})

// Live bench strip
export const benchPlate = style({
  padding: 'clamp(24px, 3vw, 32px)',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  display: 'grid',
  gap: '20px',
})

export const benchHead = style([
  sectionHead,
  {
    marginBottom: 0,
  },
])

export const benchBody = style([
  workCardExcerpt,
  {
    maxWidth: '64ch',
  },
])

export const benchChips = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
  gap: '10px',
})

export const benchChip = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
  padding: '12px 14px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.ground,
  color: vars.color.ink,
  textDecoration: 'none',
  fontSize: '13.5px',
  fontWeight: 500,
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}, background-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      borderColor: vars.color.accent,
      backgroundColor: vars.color.accentSoft,
      color: vars.color.accentSoftInk,
    },
  },
})

export const benchChipIndex = style({
  fontFamily: vars.font.mono,
  fontSize: '11px',
  color: vars.color.inkMuted,
  marginRight: '6px',
})

// Career + Writing split
export const splitGrid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
  gap: 'clamp(32px, 5vw, 56px)',
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const timelineList = style({
  display: 'grid',
  gap: '14px',
})

export const timelineRow = style({
  display: 'grid',
  gap: '6px',
  paddingBottom: '14px',
  borderBottom: `1px solid ${vars.color.border}`,
  selectors: {
    '&:last-child': {
      borderBottom: 'none',
      paddingBottom: 0,
    },
  },
})

export const timelineHead = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  gap: '4px 12px',
})

export const timelineCompany = style({
  fontFamily: vars.font.display,
  fontSize: '16px',
  fontWeight: 600,
  color: vars.color.ink,
})

export const timelineRole = style({
  fontSize: '14px',
  color: vars.color.inkSecondary,
})

export const barTrack = style({
  width: '100%',
  height: '6px',
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.recessed,
  overflow: 'hidden',
})

export const barFill = style({
  height: '100%',
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.accent,
})

export const postList = style({
  display: 'grid',
})

export const postRow = style({
  display: 'grid',
  gap: '6px',
  paddingBlock: '14px',
  borderBottom: `1px solid ${vars.color.border}`,
  selectors: {
    '&:first-child': {
      paddingTop: 0,
    },
    '&:last-child': {
      borderBottom: 'none',
      paddingBottom: 0,
    },
  },
})

export const postMeta = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '8px 12px',
})

export const postLink = style({
  fontFamily: vars.font.display,
  fontSize: '16px',
  fontWeight: 600,
  lineHeight: 1.3,
  color: vars.color.ink,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      color: vars.color.accent,
      textDecoration: 'underline',
    },
  },
})

// Closing contact plate
export const contactSection = style([
  section,
  {
    paddingTop: 'clamp(56px, 7vw, 88px)',
    paddingBottom: 'clamp(64px, 8vw, 96px)',
  },
])

export const contactPlate = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 0.9fr)',
  gap: '28px 40px',
  alignItems: 'center',
  padding: 'clamp(28px, 4vw, 48px)',
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.invertedBg,
  color: vars.color.invertedInk,
  boxShadow: vars.color.shadowMd,
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const contactEyebrow = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: vars.color.invertedMuted,
})

export const contactTitle = style({
  marginTop: '8px',
  fontFamily: vars.font.display,
  fontSize: 'clamp(26px, 3vw, 36px)',
  fontWeight: 700,
  letterSpacing: '-0.025em',
  lineHeight: 1.12,
  color: vars.color.invertedInk,
})

export const contactBody = style({
  marginTop: '10px',
  maxWidth: '52ch',
  fontSize: '15.5px',
  lineHeight: 1.55,
  color: vars.color.invertedMuted,
})

export const contactActions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
  justifyContent: 'flex-end',
  '@media': {
    [NARROW_QUERY]: {
      justifyContent: 'flex-start',
    },
  },
})

export const invertedPrimaryBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  minHeight: '42px',
  paddingInline: '18px',
  border: `1px solid ${vars.color.invertedInk}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.invertedInk,
  color: vars.color.invertedBg,
  fontSize: '14px',
  fontWeight: 600,
  textDecoration: 'none',
  transition: `opacity ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      opacity: 0.88,
    },
  },
})

export const invertedSecondaryBtn = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  minHeight: '42px',
  paddingInline: '18px',
  border: `1px solid ${vars.color.invertedMuted}`,
  borderRadius: vars.radius.sm,
  backgroundColor: 'transparent',
  color: vars.color.invertedInk,
  fontSize: '14px',
  fontWeight: 600,
  textDecoration: 'none',
  transition: `background-color ${vars.motion.fast} ${vars.motion.ease}, border-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      borderColor: vars.color.invertedInk,
      backgroundColor: 'rgba(128, 128, 128, 0.16)',
    },
  },
})
