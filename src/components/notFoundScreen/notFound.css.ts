import { heading, scaled } from '@styles/heading'
import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const layout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, .9fr) minmax(0, 1.1fr)',
  alignItems: 'center',
  gap: 'clamp(30px, 7vw, 96px)',
  minHeight: 'min(62vh, 650px)',
  '@media': { [PHONE_QUERY]: { gridTemplateColumns: '1fr', minHeight: 0, gap: 28 } },
})
export const pageTitle = style({
  ...heading,
  gridColumn: '1',
  gridRow: '1',
  alignSelf: 'end',
  fontSize: scaled('clamp(42px, 6vw, 84px)'),
  lineHeight: 0.95,
  letterSpacing: '-.055em',
  margin: 0,
})
export const copy = style({ gridColumn: '1', gridRow: '2', alignSelf: 'start' })
export const code = style({
  display: 'block',
  ...heading,
  fontSize: scaled('clamp(72px, 10vw, 132px)'),
  lineHeight: 0.8,
  letterSpacing: '-.07em',
  color: vars.color.ring,
})
export const message = style({
  maxWidth: '32ch',
  marginTop: 24,
  fontSize: scaled('clamp(18px, 2vw, 25px)'),
  lineHeight: 1.45,
})
export const back = style({
  display: 'inline-flex',
  gap: 16,
  marginTop: 24,
  padding: '14px 18px',
  color: vars.color.onInk,
  background: vars.color.ink,
  textDecoration: 'none',
  fontWeight: 700,
  ':hover': { background: vars.color.ring },
})
export const print = style({
  position: 'relative',
  gridColumn: '2',
  gridRow: '1 / span 2',
  minHeight: 360,
  background: '#203bdc',
  overflow: 'hidden',
  '@media': {
    [PHONE_QUERY]: { gridColumn: '1', gridRow: '3', minHeight: 240, aspectRatio: '1.5 / 1' },
  },
})
export const doorway = style({
  position: 'absolute',
  inset: '12% 18% 0',
  border: '16px solid #f8f7f2',
  borderBottom: 0,
  selectors: {
    '&::before': {
      content: '',
      position: 'absolute',
      inset: '12% 18% 0',
      border: '12px solid #f8f7f2',
      borderBottom: 0,
    },
    '&::after': {
      content: '',
      position: 'absolute',
      top: '20%',
      right: '-25%',
      width: '40%',
      height: '58%',
      background: '#e1ff55',
    },
  },
})
export const shadow = style({
  position: 'absolute',
  inset: '70% -10% 0 25%',
  background: vars.color.ink,
  clipPath: 'polygon(0 0, 100% 0, 75% 100%, 0 100%)',
})
