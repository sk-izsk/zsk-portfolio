import { scaled } from '@styles/heading'
import { vars } from '@styles/theme.css'
import { MOTION_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

const appear = keyframes({ from: { opacity: 0 } })

export const dialog = style({
  position: 'fixed',
  inset: 0,
  width: '100%',
  height: '100%',
  maxWidth: 'none',
  maxHeight: 'none',
  padding: 20,
  border: 0,
  background: 'none',
  overflow: 'hidden',
  selectors: {
    '&[open]': { display: 'grid', placeItems: 'center' },
    '&::backdrop': { background: 'rgba(20, 6, 16, 0.55)', transition: 'opacity 0.4s' },
    '&[data-closing]::backdrop': { opacity: 0 },
  },
  '@media': {
    [MOTION_QUERY]: {
      selectors: { '&::backdrop': { animation: `${appear} 0.4s` } },
    },
  },
})

export const panel = style({
  width: 'min(720px, 100%)',
  maxHeight: '100%',
  padding: 'clamp(22px, 3.4vw, 44px)',
  overflow: 'auto',
  overscrollBehavior: 'contain',
  background: vars.color.paper,
  color: vars.color.text,
})

export const top = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'start',
  gap: 20,
})

export const title = style({
  fontSize: scaled('clamp(26px, 3.6vw, 44px)'),
  overflowWrap: 'anywhere',
})

export const close = style({
  flex: 'none',
  display: 'grid',
  placeItems: 'center',
  width: 44,
  height: 44,
  border: 0,
  background: vars.color.ink,
  color: vars.color.onInk,
  ':hover': { background: vars.color.hot, color: vars.color.onHot },
})
