import { heading } from '@styles/heading'
import { vars } from '@styles/theme.css'
import { PHONE_QUERY, REDUCED_MOTION_QUERY } from '@utils/media'
import { globalStyle } from '@vanilla-extract/css'

globalStyle('*, ::before, ::after', {
  margin: 0,
  padding: 0,
  boxSizing: 'border-box',
  minWidth: 0,
})

globalStyle('html', {
  overflowX: 'clip',
  scrollBehavior: 'smooth',
  '@media': {
    [REDUCED_MOTION_QUERY]: {
      scrollBehavior: 'auto',
    },
  },
})

globalStyle('html:has(dialog[open])', {
  overflow: 'hidden',
})

globalStyle('body', {
  minHeight: '100vh',
  backgroundColor: vars.color.ground,
  backgroundImage: `linear-gradient(to right, ${vars.color.grid} 1px, transparent 1px), linear-gradient(to bottom, ${vars.color.grid} 1px, transparent 1px)`,
  backgroundSize: '48px 48px',
  color: vars.color.ink,
  fontFamily: vars.font.body,
  fontSize: '16px',
  fontWeight: 400,
  lineHeight: 1.6,
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
  overflowX: 'clip',
  transition: `background-color ${vars.motion.normal} ${vars.motion.ease}, color ${vars.motion.normal} ${vars.motion.ease}`,
  '@media': {
    [PHONE_QUERY]: {
      backgroundSize: '36px 36px',
    },
  },
})

globalStyle('main', {
  minHeight: 'calc(100vh - 240px)',
})

globalStyle('h1, h2, h3, h4', heading)

globalStyle('h1', {
  fontSize: 'clamp(34px, 5vw, 60px)',
  fontWeight: 700,
  letterSpacing: '-0.03em',
  lineHeight: 1.04,
})

globalStyle('h2', {
  fontSize: 'clamp(26px, 3vw, 38px)',
  fontWeight: 600,
  letterSpacing: '-0.025em',
  lineHeight: 1.12,
})

globalStyle('h3', {
  fontSize: 'clamp(19px, 1.8vw, 24px)',
  fontWeight: 600,
  letterSpacing: '-0.015em',
  lineHeight: 1.2,
})

globalStyle('h4', {
  fontSize: '18px',
  fontWeight: 600,
  letterSpacing: '-0.01em',
  lineHeight: 1.25,
})

globalStyle('a', {
  color: 'inherit',
  textUnderlineOffset: '3px',
  textDecorationThickness: '1px',
})

globalStyle('button, input, textarea, select', {
  font: 'inherit',
  color: 'inherit',
})

globalStyle('button', {
  cursor: 'pointer',
})

globalStyle('ul, ol', {
  listStyle: 'none',
})

globalStyle('svg', {
  flexShrink: 0,
})

globalStyle('code, pre, kbd, samp', {
  fontFamily: vars.font.mono,
})

globalStyle(':focus-visible', {
  outline: `2px solid ${vars.color.accent}`,
  outlineOffset: '3px',
  borderRadius: vars.radius.xs,
})

globalStyle('[tabindex="-1"]:focus', {
  outline: 'none',
})

globalStyle('::selection', {
  backgroundColor: vars.color.accent,
  color: vars.color.onAccent,
})

globalStyle('*, ::before, ::after, ::backdrop', {
  '@media': {
    [REDUCED_MOTION_QUERY]: {
      transitionDuration: '0.01ms !important',
      animationDuration: '0.01ms !important',
      animationDelay: '0ms !important',
      animationIterationCount: '1 !important',
    },
  },
})
