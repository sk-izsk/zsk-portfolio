import { style } from '@vanilla-extract/css'

export const title = style({
  maxWidth: '16em',
  fontSize: 'clamp(32px, 4.2vw, 60px)',
  overflowWrap: 'anywhere',
})

export const details = style({ maxWidth: 760 })
