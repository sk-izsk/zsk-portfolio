import { heading, scaled } from '@styles/heading'
import { style } from '@vanilla-extract/css'

export const mail = style({
  ...heading,
  display: 'block',
  fontSize: scaled('clamp(24px, 5.2vw, 80px)'),
  letterSpacing: '-0.045em',
  overflowWrap: 'anywhere',
  textDecorationThickness: '0.06em',
  textUnderlineOffset: '0.14em',
})

export const formIntro = style({ marginTop: 16 })

export const form = style({
  display: 'grid',
  gap: 18,
  maxWidth: 640,
})

export const label = style({ fontWeight: 800 })

export const error = style({ marginTop: 8, fontWeight: 500 })
