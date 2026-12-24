import { heading, scaled } from '@styles/heading'
import { BAR_HEIGHT } from '@styles/layout.css'
import { inFabric, vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { style } from '@vanilla-extract/css'

export const menu = style({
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
  color: vars.color.onInk,
  selectors: {
    '&[open]': { display: 'flex', flexDirection: 'column' },
    // The hem of the cloth, with a line of stitches along it.
    [inFabric]: {
      background: vars.color.paper,
      color: vars.color.text,
      borderBottom: `14px solid ${vars.color.soft}`,
    },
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
  background: vars.color.onInk,
  color: vars.color.ink,
  selectors: {
    [inFabric]: { background: vars.color.text, color: vars.color.paper },
  },
})

export const menuNav = style({
  display: 'grid',
  alignContent: 'center',
  flex: 1,
  gap: 6,
  padding: '20px 0',
})

export const menuLink = style({
  ...heading,
  justifySelf: 'start',
  padding: '6px 0',
  fontSize: scaled('clamp(38px, 12vw, 68px)'),
  textDecoration: 'none',
  textUnderlineOffset: '0.14em',
  selectors: {
    '&[aria-current]': {
      textDecoration: 'underline',
      textDecorationColor: vars.color.hot,
      textDecorationThickness: '0.09em',
    },
    [inFabric]: {
      padding: '10px 0',
      borderBottom: `4px dashed ${vars.color.soft}`,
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
