import { MOTION_QUERY, PHONE_QUERY, REDUCED_MOTION_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

// Settles slightly past its target, which reads as a soft spring.
const spring = 'cubic-bezier(0.34, 1.4, 0.64, 1)'
const SHAPE = `450ms ${spring}`

export const TRIGGER_HEIGHT = 54
export const TRIGGER_OFFSET = 20
const ICON_OFFSET = (TRIGGER_HEIGHT - 22) / 2

const teaserSlide = keyframes({
  '0%, 100%': { opacity: 0, transform: 'translateY(8px)' },
  '6%, 92%': { opacity: 1, transform: 'none' },
})

export const triggerWrap = style({
  position: 'fixed',
  right: TRIGGER_OFFSET,
  bottom: TRIGGER_OFFSET,
  zIndex: 951,
  selectors: {
    '&[data-hidden]': { visibility: 'hidden' },
  },
  '@media': {
    [PHONE_QUERY]: {
      selectors: {
        // The open chat fills a phone screen and has its own close button. Hidden rather than
        // removed, because the close motion still needs to know where the button is.
        '&[data-open]': { visibility: 'hidden' },
      },
    },
  },
})

export const teaser = style({
  position: 'absolute',
  right: 0,
  bottom: 'calc(100% + 12px)',
  width: 'max-content',
  maxWidth: 'min(280px, calc(100vw - 48px))',
  padding: '10px 14px',
  border: '1px solid var(--ds-ink)',
  background: 'var(--ds-paper)',
  color: 'var(--ds-ink)',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  textAlign: 'left',
  opacity: 0,
  '@media': {
    [MOTION_QUERY]: { animation: `${teaserSlide} 6000ms ease-out both` },
    [REDUCED_MOTION_QUERY]: { display: 'none' },
    // It would cover the text there.
    [PHONE_QUERY]: { display: 'none' },
  },
})

// A drawn tab: flat accent block, square corners, a mono label.
export const trigger = style({
  position: 'relative',
  isolation: 'isolate',
  height: TRIGGER_HEIGHT,
  padding: '0 26px',
  border: '1px solid var(--ds-ink)',
  background: 'none',
  color: 'var(--ds-on-accent)',
  // The tab keeps its width and only shows its square end when it is the close button.
  clipPath: 'inset(0 0 0 0 round 0)',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  '@media': {
    [MOTION_QUERY]: { transition: `clip-path ${SHAPE}` },
  },
  selectors: {
    '&[data-open]': { clipPath: `inset(0 0 0 calc(100% - ${TRIGGER_HEIGHT}px) round 0)` },
    // Drawn inside the button, because its clipped shape would cut off an outline outside it.
    '&:focus-visible': { outline: '2px solid var(--ds-accent)', outlineOffset: 3 },
  },
})

export const fill = style({
  position: 'absolute',
  inset: 0,
  zIndex: -1,
  background: 'var(--ds-accent)',
  selectors: {
    '[data-open] > &': { left: `calc(100% - ${TRIGGER_HEIGHT}px)` },
  },
})

export const triggerLabel = style({
  '@media': {
    [MOTION_QUERY]: { transition: 'opacity 200ms ease-out' },
  },
  selectors: {
    '[data-open] > &': { opacity: 0 },
    [`${trigger}:hover &`]: { textDecoration: 'underline', textUnderlineOffset: 4 },
  },
})

export const triggerClose = style({
  position: 'absolute',
  right: ICON_OFFSET,
  top: ICON_OFFSET,
  opacity: 0,
  transform: 'rotate(-90deg) scale(0.6)',
  '@media': {
    [MOTION_QUERY]: { transition: `opacity 200ms ease-out, transform ${SHAPE}` },
  },
  selectors: {
    '[data-open] > &': { opacity: 1, transform: 'none' },
  },
})
