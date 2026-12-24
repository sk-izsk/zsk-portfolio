import { vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const line = style({
  position: 'relative',
  // The line runs from one side of the screen to the other, just under the title.
  margin: `-60px calc(${GUTTER} * -1) 0`,
  '@media': {
    [PHONE_QUERY]: { marginTop: -34 },
  },
})

export const view = style({ position: 'relative' })

export const canvas = style({
  display: 'block',
  width: '100%',
  height: 'clamp(320px, 50vh, 640px)',
  cursor: 'grab',
  touchAction: 'pan-y',
  '@media': {
    [PHONE_QUERY]: { height: 330 },
  },
})

export const hint = style({
  position: 'absolute',
  zIndex: 1,
  padding: '6px 12px',
  background: vars.color.ink,
  color: vars.color.onInk,
  fontWeight: 800,
  whiteSpace: 'nowrap',
  pointerEvents: 'none',
})

const side = style({
  position: 'absolute',
  top: '42%',
  display: 'grid',
  placeItems: 'center',
  width: 56,
  height: 72,
  border: 0,
  background: vars.color.ink,
  color: vars.color.onInk,
  ':hover': { background: vars.color.hot, color: vars.color.onHot },
  ':disabled': { visibility: 'hidden' },
  '@media': {
    [PHONE_QUERY]: { width: 44, height: 60 },
  },
})

export const previous = style([side, { left: 0 }])
export const next = style([side, { right: 0 }])

export const caption = style({
  display: 'grid',
  justifyItems: 'center',
  gap: 10,
  padding: '0 20px',
  textAlign: 'center',
})

export const pins = style({
  display: 'flex',
  justifyContent: 'center',
  gap: 2,
})

export const pin = style({
  padding: '8px 8px',
  border: 0,
  background: 'none',
})

export const pinBar = style({
  display: 'block',
  width: 8,
  height: 22,
  background: 'currentColor',
  opacity: 0.35,
  transition: 'height 0.2s',
  selectors: {
    [`${pin}[aria-current] &`]: { height: 32, opacity: 1 },
  },
})

export const name = style({ fontSize: 21 })

export const help = style({ fontSize: 15 })
