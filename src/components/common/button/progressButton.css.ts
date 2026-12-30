import { inFabric, inPaper, vars } from '@styles/theme.css'
import { MOTION_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

const WAVE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 10'%3E%3Cpath d='M0 5Q10-5 20 5T40 5V10H0Z'/%3E%3C/svg%3E")`
const STITCHES = 'repeating-linear-gradient(90deg, currentColor 0 9px, transparent 9px 15px)'

// Fills the whole button, waits a moment, and leaves on the other side.
const sweep = keyframes({
  from: { clipPath: 'inset(0 100% 0 0)' },
  '45%, 60%': { clipPath: 'inset(0)' },
  to: { clipPath: 'inset(0 0 0 100%)' },
})

/**
 * The button shows its own progress. While it is busy a colour runs through it. Once it is done,
 * ink fills it from the bottom on Paper, and on Fabric a hemmed cloth drops over it.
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
      background: vars.color.soft,
    },
    [`${inPaper}::before`]: {
      inset: '-12px -40px -12px',
      maskImage: `${WAVE}, linear-gradient(#000 0 0)`,
      maskSize: '40px 10px, 100% 100%',
      maskPosition: '0 0, 0 9px',
      maskRepeat: 'repeat-x, no-repeat',
      transform: 'translate(-40px, 100%)',
    },
    [`${inFabric}::before`]: {
      // Taller than the button, so nothing shows above it when it bounces.
      inset: '-20px 0 0',
      background: `${STITCHES} 0 calc(100% - 5px) / 100% 2px no-repeat ${vars.color.soft}`,
      transform: 'translateY(-101%)',
    },
    '&[data-state="done"]::before': { transform: 'none' },
    '&[data-state="busy"]::after': {
      content: '',
      position: 'absolute',
      zIndex: -1,
      inset: 0,
      background: vars.color.hot,
    },
    [`${inFabric}[data-state="busy"]::after`]: {
      background: `${STITCHES} 0 5px / 100% 2px no-repeat, ${STITCHES} 0 calc(100% - 5px) / 100% 2px no-repeat ${vars.color.hot}`,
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
