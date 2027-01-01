import { focusRing, light, room, vars } from '@styles/theme.css'
import { NARROW_QUERY } from '@utils/media'
import { createVar, style } from '@vanilla-extract/css'

const open = createVar()

export const door = style({
  vars: {
    [open]: '0',
    // The white ring sits on the ink frame around the light behind the door.
    [focusRing]: vars.color.white,
  },
  position: 'relative',
  display: 'block',
  textDecoration: 'none',
  perspective: '1100px',
  background: light,
  boxShadow: `0 0 0 8px ${vars.color.ink}`,
  selectors: {
    '&:hover': { vars: { [open]: '0.24' } },
    '&:focus-visible': { vars: { [open]: '0.24' } },
    '&[data-state="ajar"]': { vars: { [open]: '0.16' } },
    '&[data-state="near"]': { vars: { [open]: '0.34' } },
    '&[data-state="open"]': { vars: { [open]: '1' } },
  },
  '@media': {
    [NARROW_QUERY]: {
      boxShadow: `0 0 0 5px ${vars.color.ink}`,
    },
  },
})

export const leaf = style({
  position: 'absolute',
  inset: 0,
  padding: '16px 16px',
  background: room,
  transformOrigin: '0 50%',
  transform: `rotateY(calc(${open} * 74deg))`,
  transition: `transform .7s ${vars.ease.swing}, filter .7s`,
  backfaceVisibility: 'visible',
  selectors: {
    '&::after': {
      content: '',
      position: 'absolute',
      right: 14,
      top: '52%',
      width: 13,
      height: 42,
      background: vars.color.ink,
    },
    [`${door}[data-state="near"] &`]: { filter: 'brightness(.9)' },
    [`${door}[data-state="open"] &`]: { filter: 'brightness(.9)' },
  },
  '@media': {
    [NARROW_QUERY]: {
      padding: '12px 7px',
      selectors: {
        '&::after': { right: 7, width: 8, height: 30 },
      },
    },
  },
})

export const leafTitle = style({
  display: 'block',
  fontWeight: 500,
  fontSize: 'clamp(22px, 2.3vw, 37px)',
  letterSpacing: '-0.035em',
  lineHeight: 1,
  '@media': {
    [NARROW_QUERY]: {
      writingMode: 'vertical-rl',
      fontSize: 30,
    },
  },
})

export const leafNote = style({
  display: 'block',
  marginTop: 9,
  fontSize: 15,
  lineHeight: 1.3,
  '@media': {
    [NARROW_QUERY]: { display: 'none' },
  },
})

export const spill = style({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 'calc(100% + 0px)',
  height: '20vh',
  background: `linear-gradient(${light}, transparent)`,
  clipPath: 'polygon(0 0, 100% 0, 150% 100%, -10% 100%)',
  transformOrigin: '50% 0',
  transform: `scaleY(calc(${open} * 1.2))`,
  opacity: `calc(${open} * 1.4)`,
  transition: 'transform .7s, opacity .5s',
  pointerEvents: 'none',
})

export const reader = style({
  position: 'absolute',
  left: 'calc(100% + 18px)',
  top: '47%',
  width: 20,
  height: 36,
  background: vars.color.ink,
  selectors: {
    '&::after': {
      content: '',
      position: 'absolute',
      left: 6,
      top: 7,
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: vars.color.refused,
      transition: 'background .15s',
    },
    [`${door}[data-state="near"] &::after`]: {
      background: vars.color.allowed,
      boxShadow: `0 0 0 5px color-mix(in srgb, ${vars.color.allowed} 33%, transparent)`,
    },
    [`${door}[data-state="open"] &::after`]: {
      background: vars.color.allowed,
      boxShadow: `0 0 0 5px color-mix(in srgb, ${vars.color.allowed} 33%, transparent)`,
    },
  },
  '@media': {
    [NARROW_QUERY]: {
      left: 'auto',
      right: 3,
      top: -50,
      width: 15,
      height: 28,
      selectors: {
        '&::after': { left: 4, width: 7, height: 7 },
      },
    },
  },
})
