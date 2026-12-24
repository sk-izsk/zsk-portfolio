import { links } from '@styles/layout.css'
import { style } from '@vanilla-extract/css'

export const excerpt = style({
  marginTop: 18,
  fontSize: 'clamp(18px, 1.7vw, 21px)',
  fontWeight: 800,
  lineHeight: 1.4,
})

export const description = style({
  display: 'grid',
  gap: 12,
  marginTop: 14,
})

export const highlights = style({
  display: 'grid',
  gap: 8,
  marginTop: 18,
  paddingLeft: 20,
  listStyle: 'disc',
})

export const tags = style({
  marginTop: 20,
  fontWeight: 800,
})

export const actions = style([links])
