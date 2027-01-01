import { heading, scaled } from '@styles/heading'
import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { globalStyle, keyframes, style } from '@vanilla-extract/css'

const BLUE = '#203bdc'
const INK = '#171714'

const fade = keyframes({ from: { opacity: 0.95 }, to: { opacity: 0 } })
const GAP = 'clamp(24px, 5vw, 80px)'
const PLUS_BAR = 'linear-gradient(currentColor, currentColor) center'

// The demos copy screens from work, so they stay white in every theme.
const sheet = { background: '#fff', color: vars.color.deep } as const

export const contents = style({
  marginTop: 32,
  borderTop: `2px solid ${vars.color.line}`,
  borderBottom: `2px solid ${vars.color.line}`,
})

export const contentNumber = style({
  color: '#44443f',
  fontFamily: vars.font.code,
  fontSize: 13,
  fontVariantNumeric: 'tabular-nums',
})

export const contentArrow = style({
  color: BLUE,
  fontSize: 20,
  transition: 'transform 180ms ease',
})

export const fixes = style({
  marginTop: 36,
  borderBottom: `2px solid ${vars.color.line}`,
})

export const fix = style({
  borderTop: `2px solid ${vars.color.line}`,
  scrollMarginTop: 90,
})

export const fixSummary = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr) 22px',
  alignItems: 'center',
  gap: `4px ${GAP}`,
  padding: '20px 0',
  cursor: 'pointer',
  listStyle: 'none',
  '::after': {
    content: '',
    width: 22,
    height: 22,
    background: `${PLUS_BAR} / 100% 4px no-repeat, ${PLUS_BAR} / 4px 100% no-repeat`,
  },
  selectors: {
    '&::-webkit-details-marker': { display: 'none' },
    '&:focus-visible': { outline: `3px solid ${BLUE}`, outlineOffset: 4 },
    [`${fix}[open] > &::after`]: { backgroundSize: '100% 4px, 0 0' },
  },
  '@media': {
    [NARROW_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr) 22px' },
  },
})

export const fixTitle = style({
  ...heading,
  fontSize: scaled('clamp(22px, 2.3vw, 32px)'),
  lineHeight: 1.1,
  selectors: {
    [`${fixSummary}:hover &`]: {
      textDecoration: `underline 3px ${BLUE}`,
      textUnderlineOffset: 6,
    },
  },
})

export const fixResult = style({
  selectors: {
    [`${fix}[open] &`]: { visibility: 'hidden' },
  },
  '@media': {
    [NARROW_QUERY]: {
      gridRow: 2,
      selectors: {
        [`${fix}[open] &`]: { display: 'none' },
      },
    },
  },
})

export const demoFrame = style({
  minWidth: 0,
  border: `3px solid ${BLUE}`,
  padding: 'clamp(12px, 1.8vw, 24px)',
  background: '#f8f7f2',
})

export const fixBody = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.7fr)',
  alignItems: 'center',
  gap: `24px ${GAP}`,
  padding: '4px 0 40px',
  '@media': {
    [NARROW_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const fixText = style({
  display: 'grid',
  gap: 12,
  maxWidth: '44ch',
})

export const rig = style({
  padding: 'clamp(16px, 2.2vw, 30px)',
  background: vars.color.rig,
  color: vars.color.onRig,
})

export const pair = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 'clamp(14px, 2vw, 28px)',
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const reading = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'end',
  gap: 12,
  marginBottom: 14,
  lineHeight: 1.2,
})

export const readingValue = style({
  fontSize: 'clamp(30px, 3.4vw, 52px)',
  fontWeight: 800,
  fontVariantNumeric: 'tabular-nums',
  letterSpacing: '-0.04em',
  lineHeight: 0.9,
  whiteSpace: 'nowrap',
})

export const note = style({ margin: '12px 0 0' })

export const chips = style({
  isolation: 'isolate',
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
  margin: '0 0 20px',
  selectors: {
    'p + &': { marginTop: 10 },
  },
})

export const chip = style({
  position: 'relative',
  padding: '12px 16px',
  border: 0,
  background: vars.color.ring,
  color: '#fff',
  fontWeight: 800,
  selectors: {
    '&[aria-pressed="true"]': { color: vars.color.deep },
    // Slides between the tabs, over their backgrounds and under their labels. See useMarkGlide.ts.
    '&[aria-pressed="true"]::after': {
      content: '',
      position: 'absolute',
      zIndex: 1,
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      background: vars.color.tint,
    },
    '&:disabled': { opacity: 0.5, cursor: 'default' },
  },
})

export const chipLabel = style({
  position: 'relative',
  zIndex: 2,
  // The highlight reaches the new label first and leaves the old one later.
  transition: 'color 0.1s 0.2s',
  selectors: {
    [`${chip}[aria-pressed="true"] &`]: { transitionDelay: '0s' },
  },
})

export const swatch = style({
  width: 46,
  height: 46,
  border: 0,
})

export const lightButton = style({
  marginTop: 18,
  padding: '14px 20px',
  border: 0,
  background: vars.color.tint,
  color: vars.color.deep,
  fontWeight: 800,
})

export const fields = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 8,
})

export const field = style({
  position: 'relative',
  display: 'block',
})

export const fieldLabel = style({
  position: 'absolute',
  left: 12,
  top: 7,
  color: '#5d4a55',
  fontSize: 13,
  lineHeight: 1.1,
})

export const fieldInput = style({
  ...sheet,
  width: '100%',
  height: 50,
  padding: '18px 12px 2px',
  border: 0,
  borderRadius: 0,
  fontSize: 16,
  fontWeight: 800,
})

export const flash = style({
  position: 'absolute',
  inset: 0,
  background: vars.color.flash,
  opacity: 0,
  pointerEvents: 'none',
  animation: `${fade} 0.5s ease-out`,
})

export const softFlash = style([flash, { background: vars.color.tint }])

export const apps = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 14,
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const app = style({
  ...sheet,
  display: 'grid',
  justifyItems: 'start',
  gap: 26,
  padding: 16,
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: '1fr auto', alignItems: 'center', gap: 12 },
  },
})

export const appButton = style({
  padding: '12px 16px',
  color: '#fff',
  fontWeight: 800,
  transition: 'background 0.25s',
})

export const track = style({
  position: 'relative',
  height: 12,
  margin: '8px 0 30px',
  background: vars.color.ring,
})

export const ball = style({
  position: 'absolute',
  left: 0,
  top: -9,
  width: 30,
  height: 30,
  borderRadius: '50%',
  background: vars.color.tint,
})

export const list = style({
  ...sheet,
  position: 'relative',
  overflowY: 'auto',
})

export const listRow = style({
  position: 'absolute',
  left: 0,
  right: 0,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 12,
  padding: '0 16px',
  borderBottom: `1px solid ${vars.color.tint}`,
  fontVariantNumeric: 'tabular-nums',
})

export const session = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  alignItems: 'center',
  gap: 28,
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const dial = style({
  display: 'block',
  width: '100%',
  maxWidth: 280,
  margin: 'auto',
})

export const dialTrack = style({
  fill: 'none',
  stroke: vars.color.ring,
  strokeWidth: 24,
})

export const dialArc = style({
  fill: 'none',
  stroke: vars.color.tint,
  strokeWidth: 24,
})

export const dialArcLow = style({ stroke: vars.color.flash })

export const dialText = style({
  fill: '#fff',
  fontSize: 50,
  fontWeight: 800,
})

export const state = style({
  fontSize: 'clamp(24px, 2.5vw, 36px)',
  fontWeight: 800,
  letterSpacing: '-0.03em',
  lineHeight: 1.05,
})

export const emails = style({
  display: 'grid',
  alignContent: 'start',
  gap: 8,
})

export const emailsTitle = style({
  marginBottom: 6,
  fontWeight: 800,
})

export const email = style({
  ...sheet,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
})

export const emailText = style({
  flex: 1,
  padding: '13px 12px',
  border: 0,
  background: 'none',
  overflowWrap: 'anywhere',
  '@media': {
    [PHONE_QUERY]: { fontSize: 16 },
  },
})

export const emailDelete = style({
  padding: '13px 12px',
  border: 0,
  background: 'none',
  color: '#a11330',
  fontWeight: 800,
})

export const errorBox = style({
  ...sheet,
  minHeight: 170,
  padding: 20,
  overflowWrap: 'anywhere',
})

export const rawLog = style({
  fontFamily: vars.font.code,
  fontSize: 14,
  lineHeight: 1.6,
  whiteSpace: 'pre-wrap',
})

export const errorTitle = style({
  display: 'block',
  marginBottom: 8,
  fontSize: 24,
  fontWeight: 800,
  letterSpacing: '-0.02em',
  lineHeight: 1.15,
})

// White fields on a dark box need an outline that shows on both.
globalStyle(`${rig} :focus-visible`, {
  outlineColor: vars.color.flash,
})

globalStyle(`${contents} ol`, { margin: 0, padding: 0, listStyle: 'none' })
globalStyle(`${contents} li + li`, { borderTop: `1px solid ${vars.color.line}` })
globalStyle(`${contents} a`, {
  display: 'grid',
  gridTemplateColumns: '36px minmax(0, 1fr) 24px',
  alignItems: 'center',
  gap: 12,
  padding: '13px 4px',
  color: INK,
  textDecoration: 'none',
  fontWeight: 700,
})
globalStyle(`${contents} a:hover`, { color: BLUE })
globalStyle(`${contents} a:hover ${contentArrow}`, { transform: 'translate(4px, -4px)' })
globalStyle(`${contents} a:focus-visible`, { outline: `3px solid ${BLUE}`, outlineOffset: 2 })
