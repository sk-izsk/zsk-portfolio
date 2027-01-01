import { vars } from '@styles/theme.css'
import { MOTION_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

// Fills the whole button, waits a moment, and leaves on the other side.
const sweep = keyframes({
  from: { clipPath: 'inset(0 100% 0 0)' },
  '45%, 60%': { clipPath: 'inset(0)' },
  to: { clipPath: 'inset(0 0 0 100%)' },
})

/**
 * The button shows its own progress. While it is busy a colour runs through it. Once it is done,
 * A compact ink sweep marks pending and completed states.
 */
export const progressButton = style({
  position: 'relative',
  isolation: 'isolate',
  overflow: 'hidden',
  minWidth: '10.5em',
  textAlign: 'center',
  selectors: {
    '&[data-state="busy"]:disabled': { opacity: 1, color: vars.color.onHot },
    '&[data-state="done"]': { color: vars.color.text },
    '&::before': {
      content: '',
      position: 'absolute',
      zIndex: -1,
      inset: 0,
      background: vars.color.soft,
      transform: 'translateY(101%)',
    },
    '&[data-state="done"]::before': { transform: 'none' },
    '&[data-state="busy"]::after': {
      content: '',
      position: 'absolute',
      zIndex: -1,
      inset: 0,
      background: vars.color.hot,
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
