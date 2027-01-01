import { light, room, vars } from '@styles/theme.css'
import { MOTION_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

const WAVE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 10'%3E%3Cpath d='M0 5Q10-5 20 5T40 5V10H0Z'/%3E%3C/svg%3E")`

// Fills the whole button, waits a moment, and leaves on the other side.
const sweep = keyframes({
  from: { clipPath: 'inset(0 100% 0 0)' },
  '45%, 60%': { clipPath: 'inset(0)' },
  to: { clipPath: 'inset(0 0 0 100%)' },
})

/**
 * The button shows its own progress. While it is busy a colour runs through it. Once it is done,
 * ink fills it from the bottom.
 */
export const progressButton = style({
  position: 'relative',
  isolation: 'isolate',
  overflow: 'hidden',
  minWidth: '10.5em',
  textAlign: 'center',
  selectors: {
    '&[data-state="busy"]:disabled': {
      opacity: 1,
      background: light,
      color: vars.color.ink,
    },
    '&[data-state="done"]': { color: vars.color.ink },
    '&[data-state="done"]:hover:not(:disabled)': { color: vars.color.ink },
    '&::before': {
      content: '',
      position: 'absolute',
      zIndex: -1,
      inset: '-12px -40px -12px',
      background: light,
      maskImage: `${WAVE}, linear-gradient(${vars.color.ink} 0 0)`,
      maskSize: '40px 10px, 100% 100%',
      maskPosition: '0 0, 0 9px',
      maskRepeat: 'repeat-x, no-repeat',
      transform: 'translate(-40px, 100%)',
    },
    '&[data-state="done"]::before': { transform: 'none' },
    '&[data-state="busy"]::after': {
      content: '',
      position: 'absolute',
      zIndex: -1,
      inset: 0,
      background: room,
    },
  },
  '@media': {
    [MOTION_QUERY]: {
      selectors: {
        '&[data-state="done"]': { transition: 'color 0s 130ms' },
        '&::before': { transition: 'transform 700ms cubic-bezier(0.34, 1.25, 0.64, 1)' },
        '&[data-state="busy"]::after': {
          animation: `${sweep} 1.6s cubic-bezier(0.5, 0, 0.3, 1) infinite`,
        },
      },
    },
  },
})
