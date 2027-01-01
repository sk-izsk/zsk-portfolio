import { heading, scaled } from '@styles/heading'
import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { globalStyle, style } from '@vanilla-extract/css'

export const intro = style({
  maxWidth: '56ch',
  fontSize: scaled('clamp(18px, 2vw, 26px)'),
  lineHeight: 1.45,
  margin: '0 0 18px',
})
export const archiveLink = style({ display: 'inline-block', margin: '0 0 48px' })
export const list = style({
  listStyle: 'none',
  padding: 0,
  margin: 0,
  borderTop: `1px solid ${vars.color.line}`,
})
export const row = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(120px, .42fr) minmax(0, 1fr) 26px',
  alignItems: 'baseline',
  gap: 20,
  width: '100%',
  padding: '24px 0',
  border: 0,
  borderBottom: `1px solid ${vars.color.line}`,
  background: 'transparent',
  color: vars.color.ink,
  textAlign: 'left',
  textDecoration: 'none',
  cursor: 'pointer',
  ':hover': { color: vars.color.deep },
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr) 24px',
      gap: '8px 14px',
      padding: '19px 0',
    },
  },
})
export const date = style({
  fontFamily: vars.font.code,
  fontSize: 12,
  color: '#44443f',
  '@media': { [PHONE_QUERY]: { gridColumn: '1', gridRow: '1' } },
})
export const title = style({
  ...heading,
  fontSize: scaled('clamp(22px, 3vw, 42px)'),
  lineHeight: 1.1,
  minWidth: 0,
  overflowWrap: 'anywhere',
  '@media': { [PHONE_QUERY]: { gridColumn: '1', gridRow: '2' } },
  margin: 0,
})
export const rowArrow = style({
  justifySelf: 'end',
  fontSize: 19,
  transition: 'transform 180ms',
  '@media': { [PHONE_QUERY]: { gridColumn: '2', gridRow: '2' } },
})
export const empty = style({ padding: '30px 0', borderBottom: `1px solid ${vars.color.line}` })

globalStyle(`${row}:hover > ${rowArrow}`, { transform: 'translate(4px, -4px)' })
globalStyle(`${row} > ${date}`, { color: '#44443f' })
