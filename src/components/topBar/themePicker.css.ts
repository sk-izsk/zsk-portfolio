import { BAR_HEIGHT } from '@styles/layout.css'
import { vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { style } from '@vanilla-extract/css'

export const themeButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
})

export const swatch = style({
  display: 'block',
  width: '100%',
  selectors: {
    [`${themeButton} > &`]: { width: 20 },
  },
})

// The browser shows and hides it, and closes it on Escape or a click outside.
export const panel = style({
  position: 'fixed',
  inset: `${BAR_HEIGHT} ${GUTTER} auto auto`,
  width: 270,
  padding: 20,
  border: 0,
  background: vars.color.paper,
  color: vars.color.text,
  boxShadow: `10px 10px 0 ${vars.color.shadow}`,
})

export const picker = style({
  display: 'grid',
  gap: 16,
  fontWeight: 800,
})

export const looks = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 8,
})

export const look = style({
  padding: '10px 12px',
  border: '2px solid currentColor',
  background: 'none',
  fontWeight: 800,
  selectors: {
    '&[aria-pressed="true"]': { background: vars.color.text, color: vars.color.paper },
    // On Paper the phone menu has the colours of a button, not of a card.
    '[data-look="paper"] dialog &[aria-pressed="true"]': {
      background: vars.color.onInk,
      color: vars.color.ink,
    },
  },
})

export const colours = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 50px)',
  justifyContent: 'space-between',
  gap: 10,
  selectors: {
    'dialog &': { gridTemplateColumns: 'repeat(8, minmax(0, 48px))', gap: 0 },
  },
})

export const colour = style({
  aspectRatio: '1',
  padding: 3,
  border: '3px solid transparent',
  borderRadius: '50%',
  background: 'none',
  selectors: {
    '&[aria-pressed="true"]': { borderColor: 'currentColor' },
  },
})
