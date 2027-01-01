import { room } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const excerpt = style({
  maxWidth: '32em',
  fontSize: 'clamp(18px, 1.9vw, 26px)',
  lineHeight: 1.35,
})

export const description = style({
  display: 'grid',
  gap: 12,
})

export const highlights = style({
  display: 'grid',
  gap: 14,
  maxWidth: '40em',
  paddingLeft: 20,
  borderLeft: `8px solid ${room}`,
})

export const tags = style({
  overflowWrap: 'anywhere',
})

export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 10,
  marginTop: 8,
})
