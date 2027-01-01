import { BAR_HEIGHT } from '@styles/layout.css'
import { focusRing, vars } from '@styles/theme.css'
import { REDUCED_MOTION_QUERY } from '@utils/media'
import { fallbackVar, globalStyle } from '@vanilla-extract/css'

globalStyle('html', { scrollPaddingTop: `calc(${BAR_HEIGHT} + 16px)` })

globalStyle('main', {
  flex: 1,
  paddingTop: BAR_HEIGHT,
})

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
  background: vars.color.wall,
  color: vars.color.ink,
  fontFamily: vars.font.body,
  fontSize: 17,
  fontWeight: 400,
  lineHeight: 1.5,
  overflowX: 'clip',
})

globalStyle('h1, h2, h3, h4', {
  fontWeight: 500,
  letterSpacing: '-0.035em',
  lineHeight: 1,
  textWrap: 'balance',
})
globalStyle('h1', {
  fontSize: 'clamp(52px, 9.5vw, 152px)',
  letterSpacing: '-0.055em',
})
globalStyle('h2', { fontSize: 'clamp(36px, 5.6vw, 84px)' })
globalStyle('h3', { fontSize: 'clamp(22px, 2.1vw, 30px)' })

globalStyle('a', {
  color: 'inherit',
  textUnderlineOffset: 4,
  textDecorationThickness: 2,
})

globalStyle('button, input, textarea', {
  font: 'inherit',
  color: 'inherit',
})

globalStyle('button', { cursor: 'pointer' })
globalStyle('ul, ol', { listStyle: 'none' })

globalStyle(':focus-visible', {
  outline: `3px solid ${fallbackVar(focusRing, vars.color.ink)}`,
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
