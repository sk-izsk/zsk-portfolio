import { BAR_HEIGHT } from '@styles/layout.css'
import { focusRing, vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { style } from '@vanilla-extract/css'

export const menu = style({
  vars: { [focusRing]: vars.color.white },
  position: 'fixed',
  inset: 0,
  width: '100%',
  maxWidth: 'none',
  height: '100dvh',
  maxHeight: 'none',
  border: 0,
  padding: `0 ${GUTTER} 28px`,
  overflowY: 'auto',
  background: vars.color.ink,
  color: vars.color.white,
  selectors: {
    '&[open]': { display: 'flex', flexDirection: 'column' },
    '&::backdrop': { background: 'transparent' },
  },
})

export const menuTop = style({
  flex: 'none',
  display: 'flex',
  alignItems: 'center',
  height: BAR_HEIGHT,
})

export const closeButton = style({
  background: vars.color.white,
  color: vars.color.ink,
})

export const menuNav = style({
  display: 'grid',
  alignContent: 'center',
  flex: 1,
  gap: 6,
  padding: '20px 0',
})

export const menuLink = style({
  justifySelf: 'start',
  padding: '6px 0',
  fontSize: 'clamp(38px, 12vw, 68px)',
  fontWeight: 500,
  letterSpacing: '-0.035em',
  lineHeight: 1,
  textDecoration: 'none',
  textUnderlineOffset: '0.14em',
  selectors: {
    '&[aria-current]': {
      textDecoration: 'underline',
      textDecorationColor: vars.color.white,
      textDecorationThickness: '0.09em',
    },
  },
})

export const menuControls = style({
  display: 'grid',
  gap: 18,
})

export const menuControl = style({
  padding: '13px 16px',
  border: '2px solid currentColor',
  fontWeight: 800,
  textAlign: 'center',
  textDecoration: 'none',
})
