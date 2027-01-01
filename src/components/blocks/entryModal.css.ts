import { light, room, vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const dialog = style({
  position: 'fixed',
  inset: 0,
  zIndex: 40,
  width: 'min(1080px, 94vw)',
  height: 'min(760px, 90vh)',
  maxWidth: 'none',
  maxHeight: 'none',
  margin: 'auto',
  padding: 0,
  border: 0,
  background: light,
  color: vars.color.ink,
  boxShadow: `0 0 0 8px ${vars.color.ink}`,
  overflow: 'visible',
  perspective: 1800,
  selectors: {
    '&[open]': { display: 'block' },
    '&::backdrop': {
      background: `color-mix(in srgb, ${vars.color.ink} 60%, transparent)`,
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      width: '100%',
      height: '100%',
      margin: 0,
      boxShadow: 'none',
    },
  },
})

export const body = style({
  height: '100%',
  overflow: 'auto',
  overscrollBehavior: 'contain',
  padding: 'clamp(24px, 5vw, 64px)',
  display: 'grid',
  alignContent: 'start',
  gap: 22,
})

export const title = style({
  maxWidth: '11em',
  fontSize: 'clamp(36px, 5.6vw, 80px)',
  overflowWrap: 'anywhere',
  '@media': {
    // Keeps the title clear of the close button.
    [PHONE_QUERY]: { paddingTop: 52 },
  },
})

export const close = style({
  position: 'absolute',
  right: 16,
  top: 16,
  zIndex: 2,
  padding: '12px 16px',
  border: 0,
  background: vars.color.ink,
  color: vars.color.white,
  fontWeight: 600,
})

export const lid = style({
  position: 'absolute',
  inset: 0,
  display: 'none',
  background: room,
  transformOrigin: '0 50%',
  pointerEvents: 'none',
  backfaceVisibility: 'hidden',
  selectors: {
    '&[data-active]': { display: 'block' },
  },
})
