import { heading, scaled } from '@styles/heading'
import { BAR_HEIGHT, TRIGGER_HEIGHT, TRIGGER_OFFSET, TRIGGER_RING } from '@styles/layout.css'
import { inFabric, vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { MOTION_QUERY, PHONE_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

const fall = keyframes({ from: { top: -8 }, to: { top: 22 } })

// Tall on purpose: scrolling through it is what moves the picture.
export const track = style({
  position: 'relative',
  height: '620vh',
})

export const stage = style({
  position: 'sticky',
  top: BAR_HEIGHT,
  // The tallest the screen gets, so no gap opens below when a phone hides its address bar.
  height: `calc(100lvh - ${BAR_HEIGHT})`,
  overflow: 'hidden',
  selectors: {
    // The hem at the top of the cloth.
    [`${inFabric}::after`]: {
      content: '',
      position: 'absolute',
      inset: '8px 0 auto',
      height: 4,
      background: 'repeating-linear-gradient(90deg, #fff 0 13px, transparent 13px 22px)',
      opacity: 0.8,
    },
  },
})

export const canvas = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  touchAction: 'pan-y',
  selectors: {
    // Its label stays in the page for screen readers while the opening covers it.
    ':root[data-opening]:not([data-opening="reveal"]) &': { opacity: 0 },
  },
})

export const text = style({
  position: 'absolute',
  left: GUTTER,
  top: '50%',
  width: 'min(430px, calc(100vw - 40px))',
  transform: 'translateY(-50%)',
  opacity: 0,
  pointerEvents: 'none',
  transition: 'opacity 0.35s',
  '@media': {
    [PHONE_QUERY]: { top: 'auto', bottom: 'calc(84px + 100lvh - 100svh)', transform: 'none' },
  },
})

export const textShown = style({
  opacity: 1,
  pointerEvents: 'auto',
})

export const title = style({
  ...heading,
  fontSize: scaled('clamp(34px, 4.2vw, 62px)'),
  '@media': {
    [PHONE_QUERY]: { fontSize: scaled('32px') },
  },
})

export const mainTitle = style({
  ...heading,
  fontSize: scaled('clamp(40px, 5.4vw, 82px)'),
  '@media': {
    [PHONE_QUERY]: { fontSize: scaled('37px') },
  },
})

export const body = style({
  marginTop: 18,
  maxWidth: '40ch',
  '@media': {
    [PHONE_QUERY]: { marginTop: 10, lineHeight: 1.4 },
  },
})

export const key = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px 20px',
  marginTop: 18,
  fontWeight: 800,
  '@media': {
    [PHONE_QUERY]: { marginTop: 10 },
  },
})

export const keyItem = style({ display: 'flex', alignItems: 'center', gap: 8 })

export const keyMark = style({
  width: 14,
  height: 14,
  borderRadius: '50%',
  selectors: {
    '&[data-activity="quiet"]': { width: 4, height: 4 },
    // A cross-stitch.
    [`${inFabric}:not([data-activity="quiet"])`]: {
      borderRadius: 0,
      clipPath:
        'polygon(20% 0, 50% 30%, 80% 0, 100% 20%, 70% 50%, 100% 80%, 80% 100%, 50% 70%, 20% 100%, 0 80%, 30% 50%, 0 20%)',
    },
  },
})

const button = {
  background: vars.color.ink,
  color: vars.color.onInk,
  fontWeight: 800,
  ':hover': { background: vars.color.hot, color: vars.color.onHot },
} as const

export const email = style({
  ...button,
  display: 'inline-block',
  marginTop: 24,
  padding: '14px 22px',
  textDecoration: 'none',
  '@media': {
    [PHONE_QUERY]: { marginTop: 14 },
  },
})

export const cue = style({
  ...button,
  // Fixed like the Ask AI button, so both follow a phone's address bar together.
  position: 'fixed',
  left: GUTTER,
  bottom: TRIGGER_OFFSET + TRIGGER_RING,
  height: TRIGGER_HEIGHT - 2 * TRIGGER_RING,
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '0 20px',
  border: 0,
  fontSize: 16,
  '@media': {
    [PHONE_QUERY]: { padding: '0 14px', fontSize: 15 },
  },
})

export const cueDot = style({
  position: 'relative',
  width: 8,
  height: 22,
  overflow: 'hidden',
  '::before': {
    content: '',
    position: 'absolute',
    left: 0,
    top: 7,
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: 'currentColor',
  },
  '@media': {
    [MOTION_QUERY]: {
      '::before': { animation: `${fall} 1.3s cubic-bezier(0.5, 0, 0.8, 0.6) infinite` },
    },
  },
})

export const cueLong = style({
  '@media': {
    [PHONE_QUERY]: { display: 'none' },
  },
})

export const cueShort = style({
  display: 'none',
  '@media': {
    [PHONE_QUERY]: { display: 'inline' },
  },
})

export const label = style({
  position: 'absolute',
  fontSize: 14,
  lineHeight: 1.2,
  whiteSpace: 'nowrap',
  pointerEvents: 'none',
  transition: 'opacity 0.3s',
  '@media': {
    [PHONE_QUERY]: { fontSize: 13 },
  },
})

export const labelEnd = style({ transform: 'translateX(-100%)' })

export const tip = style({
  position: 'absolute',
  padding: '6px 10px',
  background: vars.color.ink,
  color: vars.color.onInk,
  fontSize: 14,
  whiteSpace: 'nowrap',
  pointerEvents: 'none',
})
