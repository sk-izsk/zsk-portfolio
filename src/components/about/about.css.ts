import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

const INK_LINE = `8px solid ${vars.color.ink}`

export const intro = style({
  maxWidth: '32em',
  marginTop: 26,
  fontSize: 'clamp(20px, 1.9vw, 29px)',
  lineHeight: 1.3,
})

export const table = style({
  display: 'block',
  width: '100%',
  marginTop: 30,
})

export const tableBody = style({ display: 'block' })

export const tableRow = style({
  display: 'grid',
  gridTemplateColumns: '1.1fr 1fr 1.3fr',
  alignItems: 'stretch',
  columnGap: 24,
  minHeight: 104,
  borderTop: INK_LINE,
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const tableCell = style({
  padding: '20px 0',
  textAlign: 'left',
  fontWeight: 400,
  verticalAlign: 'top',
  '@media': {
    [PHONE_QUERY]: { padding: '14px 0 0' },
  },
})

export const tableProblem = style([
  tableCell,
  {
    fontSize: 'clamp(20px, 1.8vw, 27px)',
    fontWeight: 500,
    letterSpacing: '-0.035em',
    lineHeight: 1.1,
  },
])

export const tableNow = style({
  position: 'relative',
  padding: 20,
  overflow: 'hidden',
  background: vars.light.about,
  textAlign: 'left',
  fontWeight: 600,
  fontSize: 20,
  lineHeight: 1.25,
  '::after': {
    content: '',
    position: 'absolute',
    inset: 0,
    background: vars.color.ink,
    transform: 'translateX(101%)',
    transition: `transform .8s ${vars.ease.heavy}`,
    pointerEvents: 'none',
  },
  selectors: {
    [`${tableRow}[data-covered="true"] &::after`]: { transform: 'none' },
  },
  '@media': {
    [PHONE_QUERY]: { marginTop: 12, padding: 16 },
  },
})

export const cellLabel = style({
  display: 'none',
  fontWeight: 500,
  '@media': {
    [PHONE_QUERY]: { display: 'inline' },
  },
})

export const directory = style({
  marginTop: 30,
  borderBottom: INK_LINE,
})

export const directoryRow = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)',
  alignItems: 'start',
  gap: '12px clamp(24px, 5vw, 80px)',
  padding: '20px 0',
  borderTop: INK_LINE,
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const directoryName = style({
  fontWeight: 500,
  fontSize: 'clamp(24px, 2.9vw, 44px)',
  letterSpacing: '-0.035em',
  lineHeight: 1.05,
  overflowWrap: 'anywhere',
})

export const directoryText = style({
  fontSize: 19,
  lineHeight: 1.45,
  overflowWrap: 'anywhere',
})

export const serviceName = style([directoryName, { fontSize: 'clamp(28px, 3.4vw, 56px)' }])

export const serviceText = style({
  fontSize: 'clamp(20px, 1.9vw, 29px)',
  lineHeight: 1.35,
  overflowWrap: 'anywhere',
})

export const educationDetail = style({
  display: 'grid',
  gap: 8,
})

export const educationPeriod = style({
  fontWeight: 500,
  fontSize: 19,
})
