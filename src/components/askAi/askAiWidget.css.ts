import { TRIGGER_HEIGHT, TRIGGER_OFFSET } from '@components/askAi/askAiTrigger.css'
import { PHONE_QUERY } from '@utils/media'
import { globalStyle, style } from '@vanilla-extract/css'

const PANEL_GAP = 16

// The chat panel: a bordered sheet on the paper, flat like the rest of the site.
export const panel = style({
  position: 'fixed',
  right: TRIGGER_OFFSET,
  bottom: TRIGGER_OFFSET + TRIGGER_HEIGHT + PANEL_GAP,
  zIndex: 950,
  width: 'min(520px, calc(100vw - 48px))',
  height: 'min(680px, calc(100dvh - 128px))',
  background: 'var(--ds-paper)',
  color: 'var(--ds-ink)',
  border: '1px solid var(--ds-ink)',
  outline: 'none',
  visibility: 'hidden',
  selectors: {
    '&[data-open]': { visibility: 'visible' },
  },
  '@media': {
    [PHONE_QUERY]: {
      inset: 0,
      width: '100vw',
      height: '100dvh',
      border: 0,
    },
  },
})

// The page behind a chat that fills the screen must not scroll.
globalStyle(`html:has(${panel}[data-open])`, {
  '@media': {
    [PHONE_QUERY]: { overflow: 'hidden' },
  },
})

export const closeButton = style({
  gridArea: 'close',
  display: 'grid',
  placeItems: 'center',
  width: 44,
  height: 44,
  border: 0,
  background: 'var(--ds-ink)',
  color: 'var(--ds-paper)',
  selectors: {
    '&:hover': { background: 'var(--ds-accent)', color: 'var(--ds-on-accent)' },
  },
})
