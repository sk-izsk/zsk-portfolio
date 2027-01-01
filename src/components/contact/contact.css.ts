import { style } from '@vanilla-extract/css'

export const mail = style({
  display: 'block',
  fontSize: 'clamp(24px, 5.2vw, 80px)',
  fontWeight: 500,
  letterSpacing: '-0.045em',
  lineHeight: 1,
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
