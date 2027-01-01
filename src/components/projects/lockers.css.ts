import { focusRing, vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

const MEDIUM_QUERY = '(min-width: 768px) and (max-width: 1100px)'
const HOVER_QUERY = '(hover: hover)'
const TOUCH_QUERY = '(hover: none)'

export const wall = style({
  vars: { [focusRing]: vars.color.white },
  display: 'grid',
  gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
  gridAutoRows: 'clamp(150px, 14vw, 210px)',
  gridAutoFlow: 'dense',
  gap: 7,
  padding: 7,
  background: vars.color.ink,
  '@media': {
    [MEDIUM_QUERY]: { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
    [PHONE_QUERY]: {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gridAutoRows: 150,
    },
  },
})

export const locker = style({
  position: 'relative',
  background: vars.light.projects,
  selectors: {
    '&[data-size="big"]': { gridColumn: 'span 2', gridRow: 'span 2' },
    '&[data-size="wide"]': { gridColumn: 'span 2' },
  },
})

export const inside = style({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  gap: 8,
  overflow: 'hidden',
  padding: '16px 16px 16px 43%',
  background: vars.light.projects,
  color: vars.color.ink,
  fontSize: 15,
  lineHeight: 1.35,
  selectors: {
    [`${locker}[data-size="big"] &`]: { padding: '24px 24px 24px 43%', fontSize: 19 },
  },
})

export const insideText = style({
  overflowWrap: 'anywhere',
})

export const tags = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '4px 10px',
  fontSize: 13,
  fontWeight: 500,
})

export const tag = style({
  whiteSpace: 'nowrap',
})

export const link = style({
  position: 'relative',
  display: 'block',
  width: '100%',
  height: '100%',
  color: vars.color.ink,
  textDecoration: 'none',
  perspective: 1000,
})

export const door = style({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  overflow: 'hidden',
  padding: 16,
  background: vars.room.projects,
  color: vars.color.ink,
  transformOrigin: '0 50%',
  transition: `transform .62s ${vars.ease.swing}`,
  selectors: {
    [`${locker}[data-size="big"] &`]: { padding: 22 },
    [`${link}:focus-visible &`]: { transform: 'rotateY(72deg)' },
  },
  '@media': {
    [HOVER_QUERY]: {
      selectors: {
        [`${link}:hover &`]: { transform: 'rotateY(72deg)' },
      },
    },
  },
})

export const name = style({
  fontWeight: 500,
  fontSize: 'clamp(17px, 1.35vw, 21px)',
  letterSpacing: '-0.025em',
  lineHeight: 1.06,
  overflowWrap: 'anywhere',
  selectors: {
    [`${locker}[data-size="big"] &`]: { fontSize: 'clamp(28px, 3.1vw, 50px)' },
  },
})

export const touchText = style({
  display: 'none',
  marginTop: 8,
  fontSize: 15,
  lineHeight: 1.25,
  overflowWrap: 'anywhere',
  '@media': {
    [TOUCH_QUERY]: {
      selectors: {
        [`${locker}[data-size="big"] &`]: { display: 'block' },
        [`${locker}[data-size="wide"] &`]: { display: 'block' },
      },
    },
  },
})

export const doorBottom = style({
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: 12,
})

export const note = style({
  fontSize: 14,
  lineHeight: 1.2,
})

export const vents = style({
  display: 'grid',
  gap: 5,
  width: 38,
})

export const vent = style({
  height: 4,
  background: vars.color.ink,
})

const fillerBase = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'flex-end',
  padding: 16,
  background: vars.room.projects,
})

export const filler6 = style([
  fillerBase,
  {
    '@media': {
      [MEDIUM_QUERY]: { display: 'none' },
      [PHONE_QUERY]: { display: 'none' },
    },
  },
])

export const filler4 = style([
  fillerBase,
  {
    display: 'none',
    '@media': {
      [MEDIUM_QUERY]: { display: 'flex' },
    },
  },
])

export const filler2 = style([
  fillerBase,
  {
    display: 'none',
    '@media': {
      [PHONE_QUERY]: { display: 'flex' },
    },
  },
])
