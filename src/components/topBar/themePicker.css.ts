import { BAR_HEIGHT } from '@styles/layout.css'
import { inFabric, inPaper, vars } from '@styles/theme.css'
import { MOTION_QUERY } from '@utils/media'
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

// The middle of the Theme button, which has only the language link to its right.
const PANEL_ORIGIN = 'calc(100% - 139px) -14px'

// Unrolled only as far as its shadow, which the clip would otherwise cut off.
const UNROLLED = 'inset(0 -12px -14px 0)'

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
  '@media': {
    [MOTION_QUERY]: {
      selectors: {
        // On Paper it spreads from the button like ink, the way the phone menu does.
        [inPaper]: {
          clipPath: `circle(0 at ${PANEL_ORIGIN})`,
          transition:
            'clip-path 260ms cubic-bezier(0.5, 0, 0.2, 1), display 260ms allow-discrete, overlay 260ms allow-discrete',
        },
        [`${inPaper}:popover-open`]: {
          clipPath: `circle(420px at ${PANEL_ORIGIN})`,
          transitionDuration: '380ms',
        },
        // On Fabric it unrolls from the bar like a cloth and swings once.
        [inFabric]: {
          clipPath: 'inset(0 -12px 100% 0)',
          transform: 'skewX(-5deg)',
          transformOrigin: 'top',
          transition:
            'clip-path 240ms ease-in, transform 240ms, display 240ms allow-discrete, overlay 240ms allow-discrete',
        },
        [`${inFabric}:popover-open`]: {
          clipPath: UNROLLED,
          transform: 'none',
          transition:
            'clip-path 360ms cubic-bezier(0.3, 0, 0.2, 1), transform 700ms cubic-bezier(0.3, 2.6, 0.5, 1), display 360ms allow-discrete, overlay 360ms allow-discrete',
        },
      },
      '@starting-style': {
        selectors: {
          [`${inPaper}:popover-open`]: { clipPath: `circle(0 at ${PANEL_ORIGIN})` },
          [`${inFabric}:popover-open`]: {
            clipPath: 'inset(0 -12px 100% 0)',
            transform: 'skewX(-5deg)',
          },
        },
      },
    },
  },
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
