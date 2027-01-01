import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { globalStyle, style } from '@vanilla-extract/css'

const BLUE = '#203bdc'
const SECONDARY_INK = '#44443f'

export const title = style({
  margin: 'clamp(54px, 8vw, 112px) 0 18px',
  fontSize: 'clamp(54px, 10vw, 136px)',
  lineHeight: 0.86,
  letterSpacing: '-0.075em',
  fontWeight: 850,
})

export const index = style({ marginTop: 18 })

export const toolbar = style({
  borderTop: `1px solid ${vars.color.line}`,
  borderBottom: `1px solid ${vars.color.line}`,
  padding: '14px 0 18px',
})

export const count = style({
  margin: '26px 0 8px',
  color: SECONDARY_INK,
  fontFamily: vars.font.code,
  fontSize: 13,
  fontVariantNumeric: 'tabular-nums',
})

export const rows = style({
  margin: 0,
  padding: 0,
  listStyle: 'none',
  borderTop: `1px solid ${vars.color.line}`,
})

export const row = style({ borderBottom: `1px solid ${vars.color.line}` })

export const projectLink = style({
  display: 'grid',
  gridTemplateColumns: '54px minmax(0, 1fr) minmax(150px, 0.42fr) 32px',
  alignItems: 'center',
  gap: '18px 24px',
  minHeight: 116,
  padding: '22px 8px',
  color: vars.color.text,
  textDecoration: 'none',
  transition: 'color 180ms ease, background-color 180ms ease',
  ':hover': { color: BLUE },
  ':focus-visible': {
    outline: `3px solid ${vars.color.ring}`,
    outlineOffset: 3,
  },
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: '32px minmax(0, 1fr) 24px',
      gap: '10px 14px',
      minHeight: 102,
      padding: '18px 2px',
    },
  },
})

export const number = style({
  alignSelf: 'start',
  paddingTop: 7,
  color: SECONDARY_INK,
  fontFamily: vars.font.code,
  fontSize: 13,
  fontVariantNumeric: 'tabular-nums',
})

export const projectCopy = style({ display: 'grid', gap: 4, minWidth: 0 })

export const projectName = style({
  margin: 0,
  fontSize: 'clamp(23px, 3vw, 38px)',
  fontWeight: 800,
  lineHeight: 1.02,
  letterSpacing: '-0.045em',
  overflowWrap: 'anywhere',
})

export const projectText = style({
  maxWidth: '58ch',
  fontSize: 'clamp(15px, 1.4vw, 18px)',
  lineHeight: 1.4,
})

export const projectMeta = style({
  display: 'grid',
  gap: 5,
  justifySelf: 'end',
  textAlign: 'right',
  color: SECONDARY_INK,
  fontFamily: vars.font.code,
  fontSize: 12,
  lineHeight: 1.35,
  '@media': {
    [PHONE_QUERY]: { gridColumn: '2 / 3', justifySelf: 'start', textAlign: 'left' },
  },
})

export const arrow = style({
  justifySelf: 'end',
  color: BLUE,
  fontSize: 22,
  transition: 'transform 180ms ease',
  selectors: { [`${projectLink}:hover &`]: { transform: 'translate(4px, -4px)' } },
})

globalStyle(`${toolbar} button`, {
  border: `1px solid ${vars.color.ink}`,
  background: vars.color.ground,
  color: vars.color.ink,
})

globalStyle(`${toolbar} button[aria-pressed="true"]`, {
  borderColor: BLUE,
  background: BLUE,
  color: '#f8f7f2',
})

globalStyle(`${toolbar} button:hover`, { borderColor: BLUE })
