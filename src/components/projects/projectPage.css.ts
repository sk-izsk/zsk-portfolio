import { scaled } from '@styles/heading'
import { vars } from '@styles/theme.css'
import { NARROW_QUERY } from '@utils/media'
import { globalStyle, style } from '@vanilla-extract/css'

const SECONDARY_INK = '#44443f'

export const title = style({
  maxWidth: '16em',
  fontSize: scaled('clamp(32px, 4.2vw, 60px)'),
  overflowWrap: 'anywhere',
})

export const details = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(180px, 0.65fr) minmax(0, 1.7fr)',
  gap: 'clamp(28px, 6vw, 88px)',
  alignItems: 'start',
  marginTop: 'clamp(38px, 6vw, 80px)',
  '@media': { [NARROW_QUERY]: { gridTemplateColumns: '1fr', gap: 28 } },
})

export const metadata = style({
  borderTop: `2px solid ${vars.color.hot}`,
  paddingTop: 12,
  fontFamily: vars.font.code,
  fontSize: 13,
  lineHeight: 1.45,
})

export const content = style({ maxWidth: 760 })

export const excerpt = style({
  margin: 0,
  fontSize: 'clamp(21px, 2vw, 29px)',
  fontWeight: 800,
  lineHeight: 1.25,
  letterSpacing: '-0.025em',
})

export const description = style({ display: 'grid', gap: 12, marginTop: 20, lineHeight: 1.65 })

export const highlights = style({
  display: 'grid',
  gap: 12,
  marginTop: 26,
  padding: 0,
  listStyle: 'none',
})

export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '14px 26px',
  alignItems: 'center',
  marginTop: 34,
})

globalStyle(`${metadata} dl`, { margin: 0 })
globalStyle(`${metadata} dl > div`, { marginBottom: 14 })
globalStyle(`${metadata} dt`, { color: SECONDARY_INK })
globalStyle(`${metadata} dd`, {
  margin: '2px 0 0',
  fontFamily: vars.font.body,
  fontSize: 15,
  fontWeight: 700,
})
globalStyle(`${highlights} li`, {
  borderTop: `1px solid ${vars.color.line}`,
  paddingTop: 12,
  lineHeight: 1.55,
})
