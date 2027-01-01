import { focusRing, vars } from '@styles/theme.css'
import { MOTION_QUERY, PHONE_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

const BELL_SIZE = 66

const ringPulse = keyframes({
  '50%': {
    boxShadow: `0 0 0 30px transparent, 0 0 0 7px color-mix(in srgb, ${vars.color.allowed} 53%, transparent)`,
  },
})

const hum = keyframes({
  to: { transform: 'translateX(2px)' },
})

export const bell = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 560px)',
  gridTemplateAreas: '"words form" "ways form"',
  alignItems: 'start',
  gap: `30px clamp(30px, 7vw, 120px)`,
  marginTop: 44,
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      gridTemplateAreas: '"words" "form" "ways"',
    },
  },
})

export const words = style({
  gridArea: 'words',
})

export const big = style({
  maxWidth: '19em',
  fontSize: 'clamp(21px, 2.1vw, 32px)',
  lineHeight: 1.28,
})

export const facts = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '4px 18px',
  marginTop: 18,
  fontWeight: 500,
})

export const ways = style({
  gridArea: 'ways',
  display: 'grid',
  justifyItems: 'start',
  gap: 12,
  fontSize: 19,
  fontWeight: 600,
})

export const emailRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 12,
  maxWidth: '100%',
})

export const mail = style({
  overflowWrap: 'anywhere',
})

export const intercom = style({
  vars: { [focusRing]: vars.color.white },
  gridArea: 'form',
  display: 'grid',
  alignContent: 'start',
  padding: 30,
  background: vars.color.ink,
  color: vars.color.white,
})

export const ringing = style({})

export const holes = style({
  height: 60,
  marginBottom: 24,
  background: `radial-gradient(circle, ${vars.room.contact} 3px, transparent 3.6px) 0 0 / 15px 15px`,
  '@media': {
    [MOTION_QUERY]: {
      selectors: {
        [`${ringing} &`]: { animation: `${hum} .08s 26 alternate` },
      },
    },
  },
})

export const fieldBlock = style({
  marginBottom: 16,
})

export const label = style({
  display: 'block',
  fontWeight: 500,
})

export const error = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  marginTop: 8,
  color: vars.color.white,
  fontWeight: 500,
})

export const errorIcon = style({
  flex: 'none',
})

export const action = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '12px 16px',
  marginTop: 8,
})

export const ring = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 16,
  padding: 0,
  border: 0,
  background: 'none',
  color: vars.color.white,
  fontSize: 20,
  fontWeight: 600,
  lineHeight: 1.2,
  textAlign: 'left',
  selectors: {
    '&:disabled': { cursor: 'default' },
  },
  '@media': {
    [PHONE_QUERY]: { fontSize: 18 },
  },
})

export const lamp = style({
  display: 'block',
  flex: 'none',
  width: BELL_SIZE,
  height: BELL_SIZE,
  borderRadius: '50%',
  background: vars.color.allowed,
  boxShadow: `0 0 0 7px color-mix(in srgb, ${vars.color.white} 15%, transparent)`,
  transition: 'box-shadow .2s, transform .15s',
  selectors: {
    [`${ring}:hover &`]: {
      boxShadow: `0 0 0 12px color-mix(in srgb, ${vars.color.white} 20%, transparent)`,
    },
    [`${ring}:active &`]: { transform: 'scale(.9)' },
  },
  '@media': {
    [MOTION_QUERY]: {
      selectors: {
        [`${ringing} &`]: { animation: `${ringPulse} .7s 3` },
      },
    },
  },
})

export const refusedLamp = style({
  background: vars.color.refused,
  boxShadow: `0 0 0 7px color-mix(in srgb, ${vars.color.refused} 15%, transparent)`,
})

export const openDoor = style({
  position: 'relative',
  flex: 'none',
  width: 46,
  height: BELL_SIZE,
  background: vars.color.white,
  perspective: 240,
  selectors: {
    '&::after': {
      content: '',
      position: 'absolute',
      inset: 0,
      background: vars.light.contact,
      transformOrigin: '0 50%',
      transform: 'rotateY(68deg)',
    },
  },
})

export const status = style({
  maxWidth: '32em',
  fontSize: 17,
  lineHeight: 1.45,
  color: vars.color.white,
})
