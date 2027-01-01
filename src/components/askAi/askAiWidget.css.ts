import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { globalStyle, style } from '@vanilla-extract/css'

const SHUTTER_MS = '450ms'

export const panel = style({
  position: 'fixed',
  top: 0,
  right: 0,
  bottom: 0,
  zIndex: 45,
  width: 'min(500px, 100vw)',
  display: 'flex',
  flexDirection: 'column',
  padding: 20,
  background: vars.room.desk,
  color: vars.color.ink,
  clipPath: 'inset(100% 0 0 0)',
  visibility: 'hidden',
  transition: `clip-path ${SHUTTER_MS} ${vars.ease.heavy}, visibility 0s ${SHUTTER_MS}`,
  outline: 'none',
  selectors: {
    '&[data-open]': {
      clipPath: 'inset(0)',
      visibility: 'visible',
      transition: `clip-path ${SHUTTER_MS} ${vars.ease.heavy}`,
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      inset: 0,
      width: '100vw',
      height: '100dvh',
      paddingBottom: `calc(20px + env(safe-area-inset-bottom))`,
    },
  },
})

// The page behind a chat that fills the screen must not scroll.
globalStyle(`html:has(${panel}[data-open])`, {
  '@media': {
    [PHONE_QUERY]: { overflow: 'hidden' },
  },
})
