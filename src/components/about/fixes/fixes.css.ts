import { focusRing, vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { createVar, style } from '@vanilla-extract/css'

const doorAngle = createVar()
const INK_LINE = `8px solid ${vars.color.ink}`

export const fixes = style({
  marginTop: 26,
})

export const fix = style({
  borderTop: INK_LINE,
  // Room for the sticky bar when a link jumps here.
  scrollMarginTop: 80,
  interpolateSize: 'allow-keywords',
  selectors: {
    '&::details-content': {
      blockSize: 0,
      overflow: 'hidden',
      contentVisibility: 'hidden',
      transition: `block-size 400ms ${vars.ease.heavy}, content-visibility 400ms allow-discrete`,
    },
    '&[open]::details-content': {
      blockSize: 'auto',
      contentVisibility: 'visible',
    },
  },
})

export const fixSummary = style({
  display: 'flex',
  alignItems: 'center',
  gap: 26,
  // The frame of the small door is a shadow, which needs room at the edge.
  padding: '20px 0 20px 5px',
  cursor: 'pointer',
  listStyle: 'none',
  vars: { [doorAngle]: '0deg' },
  selectors: {
    '&::-webkit-details-marker': { display: 'none' },
    '&:hover': { vars: { [doorAngle]: '30deg' } },
    [`${fix}[open] &`]: { vars: { [doorAngle]: '68deg' } },
  },
  '@media': {
    [PHONE_QUERY]: { gap: 18 },
  },
})

export const fixDoor = style({
  position: 'relative',
  flex: 'none',
  width: 50,
  height: 76,
  background: vars.color.white,
  boxShadow: `0 0 0 5px ${vars.color.ink}`,
  perspective: '240px',
  selectors: {
    '&::after': {
      content: '',
      position: 'absolute',
      inset: 0,
      background: vars.room.about,
      transformOrigin: '0 50%',
      transform: `rotateY(${doorAngle})`,
      transition: `transform .55s ${vars.ease.swing}`,
    },
  },
})

export const fixHeading = style({
  display: 'grid',
  gap: 4,
  minWidth: 0,
})

export const fixTitle = style({
  fontSize: 'clamp(24px, 2.9vw, 44px)',
  fontWeight: 500,
  letterSpacing: '-0.035em',
  lineHeight: 1,
  overflowWrap: 'anywhere',
})

export const fixResult = style({
  fontSize: 17,
  lineHeight: 1.4,
  overflowWrap: 'anywhere',
})

export const fixBody = style({
  display: 'grid',
  gap: 'clamp(18px, 2.5vw, 28px)',
  padding: '4px 0 0',
})

export const fixText = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 60ch))',
  gap: '12px clamp(24px, 4vw, 48px)',
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const rig = style({
  vars: { [focusRing]: vars.color.white },
  marginBottom: 28,
  padding: 'clamp(20px, 3vw, 44px)',
  background: vars.color.ink,
  color: vars.color.white,
  overflowWrap: 'anywhere',
})

export const pair = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 'clamp(14px, 2vw, 28px)',
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const reading = style({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  alignItems: 'end',
  gap: 12,
  marginBottom: 14,
  lineHeight: 1.2,
})

export const readingValue = style({
  fontSize: 'clamp(30px, 3.4vw, 52px)',
  fontWeight: 500,
  fontVariantNumeric: 'tabular-nums',
  letterSpacing: '-0.04em',
  lineHeight: 0.9,
  whiteSpace: 'nowrap',
})

export const note = style({ margin: '12px 0 0' })

export const chips = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
  margin: '0 0 20px',
  selectors: {
    'p + &': { marginTop: 12 },
  },
})

export const chip = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 44,
  padding: '12px 16px',
  border: 0,
  background: vars.color.white,
  color: vars.color.ink,
  fontWeight: 600,
  lineHeight: 1.2,
  textAlign: 'left',
  selectors: {
    '&[aria-pressed="true"]': {
      background: vars.room.about,
      boxShadow: `inset 0 0 0 3px ${vars.color.ink}`,
    },
    '&:disabled': {
      background: vars.color.wallLow,
      color: vars.color.ink,
      boxShadow: `inset 0 0 0 3px ${vars.color.ink}`,
      cursor: 'default',
    },
  },
})
