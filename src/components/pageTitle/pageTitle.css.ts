import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const pageTitle = style({
  display: 'block',
  width: '100%',
  height: 230,
  // Vertical swipes still scroll the page.
  touchAction: 'pan-y',
  '@media': {
    [PHONE_QUERY]: { height: 128 },
  },
})
