import { heading, scaled } from '@styles/heading'
import { vars } from '@styles/theme.css'
import { PHONE_QUERY, REDUCED_MOTION_QUERY } from '@utils/media'
import { globalStyle, keyframes } from '@vanilla-extract/css'

// Changing the look pulls the page along like a sheet on a line. Fabric is the button on the right,
// so it comes from there, and going back to Paper pulls the other way.
const pullOut = keyframes({ to: { transform: 'translateX(-100%)' } })
const pullIn = keyframes({ from: { transform: 'translateX(100%)' } })
const pullOutBack = keyframes({ to: { transform: 'translateX(100%)' } })
const pullInBack = keyframes({ from: { transform: 'translateX(-100%)' } })
const PULL = '750ms cubic-bezier(0.6, 0, 0.2, 1) both'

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
  background: vars.color.ground,
  color: vars.color.ink,
  fontFamily: vars.font.body,
  fontSize: 17,
  fontWeight: 500,
  lineHeight: 1.5,
  overflowX: 'clip',
  '@media': {
    [PHONE_QUERY]: { fontSize: 16 },
  },
})

globalStyle('h1, h2, h3, h4', heading)
globalStyle('h2', { fontSize: scaled('clamp(32px, 4.2vw, 60px)') })
globalStyle('h3', {
  fontFamily: vars.font.body,
  fontSize: 'clamp(22px, 2.1vw, 30px)',
  fontWeight: 800,
  letterSpacing: '-0.02em',
  lineHeight: 1.1,
})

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
  outline: `3px solid ${vars.color.hot}`,
  outlineOffset: 3,
})

// Headings and the main area only take focus from code, to tell a screen reader where it is.
globalStyle('[tabindex="-1"]:focus', { outline: 'none' })

globalStyle('::view-transition-old(root)', { animation: `${pullOut} ${PULL}` })
globalStyle('::view-transition-new(root)', { animation: `${pullIn} ${PULL}` })
globalStyle(':root[data-pull="back"]::view-transition-old(root)', { animationName: pullOutBack })
globalStyle(':root[data-pull="back"]::view-transition-new(root)', { animationName: pullInBack })
// A new colour in the same look covers the page instead. See useColourSwitch.ts.
globalStyle(
  ':root[data-recolour]::view-transition-old(root), :root[data-recolour]::view-transition-new(root)',
  { animation: 'none' },
)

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
