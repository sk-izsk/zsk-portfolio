import { PHONE_QUERY, REDUCED_MOTION_QUERY } from '@utils/media'
import { PALETTE } from '@utils/palette'
import { globalStyle } from '@vanilla-extract/css'

// Keeps the footer down on a short page.
globalStyle('main', { minHeight: 'calc(100vh - 225px)' })

globalStyle('*, ::before, ::after', {
  margin: 0,
  padding: 0,
  boxSizing: 'border-box',
  minWidth: 0,
})

globalStyle('html:has(dialog[open])', {
  overflow: 'hidden',
})

globalStyle('body', {
  background: PALETTE.bone,
  color: PALETTE.ink,
  fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
  fontSize: 17,
  fontWeight: 500,
  lineHeight: 1.5,
  overflowX: 'clip',
  '@media': {
    [PHONE_QUERY]: { fontSize: 16 },
  },
})

globalStyle('h1, h2, h3, h4', {
  fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
  fontWeight: 800,
  letterSpacing: '-0.065em',
  lineHeight: 0.96,
  textWrap: 'balance',
})
globalStyle('h1', { fontSize: 'clamp(42px, 7vw, 96px)' })
globalStyle('h2', { fontSize: 'clamp(32px, 4.2vw, 60px)' })
globalStyle('h3', {
  fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
  fontSize: 'clamp(22px, 2.1vw, 30px)',
  fontWeight: 800,
  letterSpacing: '-0.02em',
  lineHeight: 1.1,
})

globalStyle('a', {
  color: 'inherit',
  textUnderlineOffset: 4,
  textDecorationThickness: 2,
  transition: 'color 180ms ease, text-decoration-color 180ms ease',
})

globalStyle('button, input, textarea', {
  font: 'inherit',
  color: 'inherit',
})

globalStyle('button', { cursor: 'pointer' })
globalStyle('ul, ol', { listStyle: 'none' })

globalStyle(':focus-visible', {
  outline: `3px solid ${PALETTE.blue}`,
  outlineOffset: 3,
})

// Headings and the main area only take focus from code, to tell a screen reader where it is.
globalStyle('[tabindex="-1"]:focus', { outline: 'none' })

globalStyle('*, ::before, ::after, ::backdrop', {
  '@media': {
    [REDUCED_MOTION_QUERY]: {
      transition: 'none !important',
      animationDuration: '1ms !important',
      animationDelay: '0ms !important',
      animationIterationCount: '1 !important',
    },
  },
})
