import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const introPlate = style({
  display: 'grid',
  gap: '20px',
  padding: 'clamp(24px, 3.5vw, 36px)',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  boxShadow: vars.color.shadowSm,
})

export const introLead = style({
  maxWidth: '62ch',
  fontFamily: vars.font.display,
  fontSize: 'clamp(20px, 2.2vw, 27px)',
  fontWeight: 600,
  letterSpacing: '-0.02em',
  lineHeight: 1.28,
  color: vars.color.ink,
  textWrap: 'pretty',
})

export const introBio = style({
  maxWidth: '72ch',
  fontSize: '15.5px',
  lineHeight: 1.65,
  color: vars.color.inkSecondary,
})

export const chipRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
})

export const specChip = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '4px 10px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.xs,
  backgroundColor: vars.color.ground,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  color: vars.color.inkSecondary,
})

export const introActions = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '12px',
  paddingTop: '4px',
})

export const jumpRail = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px',
  marginTop: '24px',
  paddingBlock: '12px',
  borderBlock: `1px solid ${vars.color.border}`,
})

export const jumpLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '6px 12px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.surface,
  color: vars.color.inkSecondary,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  textDecoration: 'none',
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}, color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      borderColor: vars.color.accent,
      color: vars.color.accent,
    },
  },
})

export const section = style({
  marginTop: 'clamp(52px, 6vw, 84px)',
  paddingTop: 'clamp(32px, 4vw, 48px)',
  borderTop: `1px solid ${vars.color.border}`,
  scrollMarginTop: '76px',
})

export const sectionHeader = style({
  display: 'grid',
  gap: '8px',
  marginBottom: '24px',
})

export const sectionEyebrow = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: vars.color.accent,
})

export const sectionIntro = style({
  maxWidth: '66ch',
  fontSize: '15.5px',
  lineHeight: 1.6,
  color: vars.color.inkSecondary,
})

// Improvements table
export const tableFrame = style({
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  overflow: 'hidden',
})

export const table = style({
  width: '100%',
  borderCollapse: 'collapse',
  textAlign: 'left',
})

export const tableHead = style({
  backgroundColor: vars.color.recessed,
  borderBottom: `1px solid ${vars.color.border}`,
  '@media': {
    [PHONE_QUERY]: {
      display: 'none',
    },
  },
})

export const tableHeadCell = style({
  padding: '12px 18px',
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 600,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const tableRow = style({
  borderBottom: `1px solid ${vars.color.border}`,
  selectors: {
    '&:last-child': {
      borderBottom: 'none',
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      display: 'grid',
      gap: '6px',
      padding: '16px',
    },
  },
})

export const tableCell = style({
  padding: '16px 18px',
  verticalAlign: 'top',
  fontSize: '14.5px',
  lineHeight: 1.5,
  color: vars.color.inkSecondary,
  '@media': {
    [PHONE_QUERY]: {
      padding: 0,
    },
  },
})

export const tableProblem = style([
  tableCell,
  {
    fontFamily: vars.font.display,
    fontWeight: 600,
    fontSize: '15.5px',
    color: vars.color.ink,
  },
])

export const tableResult = style([
  tableCell,
  {
    fontWeight: 500,
    color: vars.color.signalSoftInk,
    backgroundColor: vars.color.signalSoft,
    '@media': {
      [PHONE_QUERY]: {
        padding: '8px 10px',
        borderRadius: vars.radius.xs,
        marginTop: '4px',
      },
    },
  },
])

export const cellLabel = style({
  display: 'none',
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 600,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
  '@media': {
    [PHONE_QUERY]: {
      display: 'block',
      marginBottom: '2px',
    },
  },
})

// Work history
export const entries = style({
  display: 'grid',
  gap: '16px',
})

export const jobCard = style({
  display: 'grid',
  gridTemplateColumns: '156px minmax(0, 1fr)',
  gap: '16px 28px',
  padding: 'clamp(20px, 3vw, 28px)',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      gap: '14px',
    },
  },
})

export const rulerBlock = style({
  display: 'grid',
  alignContent: 'start',
  gap: '8px',
})

export const rulerMeta = style({
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  color: vars.color.inkMuted,
})

export const months = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(12, 8px)',
  gap: '3px',
  width: 'fit-content',
})

export const month = style({
  width: '8px',
  height: '8px',
  borderRadius: '1.5px',
  backgroundColor: vars.color.accent,
})

export const entryContent = style({
  display: 'grid',
  gap: '10px',
})

export const entryHead = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  gap: '4px 16px',
})

export const entryDetail = style({
  fontSize: '14.5px',
  color: vars.color.inkSecondary,
})

export const entryPeriod = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  color: vars.color.inkMuted,
})

export const summary = style({
  display: 'grid',
  gap: '6px',
  paddingLeft: '18px',
  listStyleType: 'disc',
  fontSize: '15px',
  lineHeight: 1.55,
  color: vars.color.inkSecondary,
})

export const highlightsToggle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  width: 'fit-content',
  marginTop: '4px',
  padding: '6px 12px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.ground,
  color: vars.color.ink,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  selectors: {
    '&:hover': {
      borderColor: vars.color.borderStrong,
      backgroundColor: vars.color.recessed,
    },
  },
})

export const highlightsList = style([
  summary,
  {
    marginTop: '6px',
    paddingTop: '12px',
    borderTop: `1px solid ${vars.color.border}`,
    fontSize: '14px',
  },
])

// Services
export const serviceGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '16px',
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const serviceCard = style({
  display: 'grid',
  alignContent: 'start',
  gap: '10px',
  padding: '24px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
})

export const serviceIndex = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 600,
  color: vars.color.accent,
})

export const serviceText = style({
  fontSize: '15px',
  lineHeight: 1.55,
  color: vars.color.inkSecondary,
})

// Skills
export const skillsGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: '16px',
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const skillGroup = style({
  display: 'grid',
  alignContent: 'start',
  gap: '12px',
  padding: '20px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
})

export const skillTitle = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 600,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: vars.color.ink,
})

export const skillItems = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
})

export const skillTag = style({
  padding: '3px 9px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.xs,
  backgroundColor: vars.color.ground,
  fontSize: '13px',
  color: vars.color.inkSecondary,
})

// Education
export const educationCard = style({
  display: 'grid',
  gridTemplateColumns: '156px minmax(0, 1fr)',
  gap: '10px 28px',
  padding: '22px 24px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      gap: '8px',
    },
  },
})

export const educationDesc = style({
  marginTop: '6px',
  fontSize: '14.5px',
  lineHeight: 1.55,
  color: vars.color.inkSecondary,
})
