import { style } from '@vanilla-extract/css'

// playGenie fills this with the rows of the window while it opens or closes.
export const genieLayer = style({
  position: 'fixed',
  inset: 0,
  // The browser's own popover styles would put it in a small box in the middle.
  width: '100vw',
  height: '100dvh',
  border: 0,
  margin: 0,
  padding: 0,
  background: 'none',
  overflow: 'hidden',
  pointerEvents: 'none',
})

export const genieRow = style({
  position: 'absolute',
  overflow: 'hidden',
  willChange: 'transform, opacity',
})
