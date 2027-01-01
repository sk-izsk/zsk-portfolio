import { heading, scaled } from '@styles/heading'
import { style } from '@vanilla-extract/css'

export const intro = style({ maxWidth: 960 })

export const name = style({
  ...heading,
  fontSize: scaled('clamp(40px, 6.5vw, 88px)'),
  overflowWrap: 'anywhere',
})

export const profession = style({
  marginTop: 16,
  fontSize: 'clamp(20px, 2.4vw, 30px)',
  fontWeight: 800,
})

export const facts = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '8px 24px',
  marginTop: 16,
  fontWeight: 800,
})

export const bio = style({ marginTop: 24 })

export const email = style({
  overflowWrap: 'anywhere',
  fontWeight: 800,
})
