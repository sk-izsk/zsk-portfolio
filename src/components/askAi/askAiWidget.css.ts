import { TRIGGER_HEIGHT, TRIGGER_OFFSET } from '@styles/layout.css'
import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { globalStyle, style } from '@vanilla-extract/css'

const PANEL_GAP = 16

export const panel = style({
  position: 'fixed',
  right: TRIGGER_OFFSET,
  bottom: TRIGGER_OFFSET + TRIGGER_HEIGHT + PANEL_GAP,
  zIndex: 950,
  width: 'min(520px, calc(100vw - 48px))',
  height: 'min(680px, calc(100dvh - 128px))',
  background: vars.color.paper,
  color: vars.color.text,
  borderTop: `4px solid ${vars.color.ring}`,
  boxShadow: `10px 10px 0 ${vars.color.shadow}`,
  outline: 'none',
  visibility: 'hidden',
  selectors: {
    '&[data-open]': { visibility: 'visible' },
  },
  '@media': {
    [PHONE_QUERY]: {
      inset: 0,
      width: '100vw',
      height: '100dvh',
      boxShadow: 'none',
    },
  },
})

// The page behind a chat that fills the screen must not scroll.
globalStyle(`html:has(${panel}[data-open])`, {
  '@media': {
    [PHONE_QUERY]: { overflow: 'hidden' },
  },
})

export const closeButton = style({
  gridArea: 'close',
  display: 'grid',
  placeItems: 'center',
  width: 44,
  height: 44,
  border: 0,
  background: vars.color.ink,
  color: vars.color.onInk,
  ':hover': { background: vars.color.hot, color: vars.color.onHot },
})
