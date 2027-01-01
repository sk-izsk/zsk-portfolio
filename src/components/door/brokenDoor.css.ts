import { vars } from '@styles/theme.css'
import { MOTION_QUERY, PHONE_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

const blink = keyframes({
  '0%, 100%': { opacity: 1 },
  '15%, 45%': { opacity: 0.15 },
  '30%, 60%': { opacity: 1 },
})

export const picture = style({
  display: 'flex',
  alignItems: 'center',
  gap: 18,
  '@media': {
    [PHONE_QUERY]: { gap: 12 },
  },
})

export const door = style({
  position: 'relative',
  display: 'block',
  width: 'clamp(190px, 28vw, 360px)',
  aspectRatio: '0.56',
  background: vars.color.white,
  boxShadow: `0 0 0 8px ${vars.color.ink}`,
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
  },
  '@media': {
    [PHONE_QUERY]: {
      width: 'clamp(150px, 48vw, 230px)',
      boxShadow: `0 0 0 5px ${vars.color.ink}`,
      selectors: {
        '&::after': { right: 8, width: 8, height: 28 },
      },
    },
  },
})

export const reader = style({
  position: 'relative',
  display: 'block',
  flex: 'none',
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
    },
  },
  '@media': {
    [MOTION_QUERY]: {
      selectors: {
        '&::after': { animation: `${blink} 1.2s ease-in-out` },
      },
    },
    [PHONE_QUERY]: {
      width: 15,
      height: 28,
      selectors: {
        '&::after': { left: 4, top: 5, width: 7, height: 7 },
      },
    },
  },
})
