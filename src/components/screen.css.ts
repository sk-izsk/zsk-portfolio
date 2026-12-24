import { GUTTER } from '@utils/gutter'
import { style } from '@vanilla-extract/css'

export const screen = style({
  padding: `clamp(20px, 3vw, 44px) ${GUTTER} 120px`,
})

export const screenState = style({
  minHeight: '40vh',
})
