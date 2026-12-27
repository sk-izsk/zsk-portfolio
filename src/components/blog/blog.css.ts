import { globalStyle, style } from '@vanilla-extract/css'

export const intro = style({
  fontSize: 'clamp(17px, 1.6vw, 20px)',
  maxWidth: 620,
  marginBottom: 8,
})

export const allPosts = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  marginBottom: 32,
})

globalStyle(`.${allPosts} a`, {
  color: 'var(--ds-accent)',
  textDecoration: 'none',
})

globalStyle(`.${allPosts} a:hover`, {
  textDecoration: 'underline',
})
