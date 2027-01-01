import { BAR_HEIGHT } from '@styles/layout.css'
import { room, vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { NARROW_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const bar = style({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  zIndex: 30,
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  height: BAR_HEIGHT,
  padding: `0 ${GUTTER}`,
  background: room,
  color: vars.color.ink,
  '@media': {
    // At 360px the four items only fit without the extra gap between them.
    [NARROW_QUERY]: { gap: 0 },
  },
})

export const name = style({
  flexShrink: 0,
  fontWeight: 600,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  '@media': {
    [NARROW_QUERY]: { marginRight: 'auto' },
  },
})

export const nav = style({
  display: 'flex',
  gap: 4,
  margin: '0 auto 0 28px',
  '@media': {
    [NARROW_QUERY]: { display: 'none' },
  },
})

export const mini = style({
  display: 'flex',
  alignItems: 'center',
  gap: 9,
  padding: '10px 12px',
  flexShrink: 0,
  textDecoration: 'none',
  fontWeight: 500,
  whiteSpace: 'nowrap',
})

export const miniDoor = style({
  position: 'relative',
  width: 15,
  height: 23,
  background: vars.color.white,
  perspective: 60,
  boxShadow: `0 0 0 2px ${vars.color.ink}`,
  selectors: {
    '&::after': {
      content: '',
      position: 'absolute',
      inset: 0,
      background: room,
      transformOrigin: '0 50%',
      transition: `transform .5s ${vars.ease.swing}`,
    },
    [`${mini}:hover &::after`]: { transform: 'rotateY(38deg)' },
    [`${mini}[aria-current] &::after`]: { transform: 'rotateY(66deg)' },
  },
})

export const side = style({
  flexShrink: 0,
  padding: '10px 12px',
  fontWeight: 500,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  '@media': {
    [NARROW_QUERY]: { padding: '10px 10px' },
  },
})

export const cv = style({
  '@media': {
    [NARROW_QUERY]: { display: 'none' },
  },
})

export const menu = style({
  display: 'none',
  flexShrink: 0,
  padding: '11px 12px',
  border: 0,
  background: 'none',
  fontWeight: 600,
  whiteSpace: 'nowrap',
  '@media': {
    [NARROW_QUERY]: { display: 'block', padding: '11px 10px' },
  },
})

export const desk = style({
  flexShrink: 0,
  padding: '11px 18px',
  border: 0,
  background: vars.color.ink,
  color: vars.color.white,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  '@media': {
    [NARROW_QUERY]: { padding: '11px 16px' },
  },
})
