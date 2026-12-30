import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const button = style({
  display: 'inline-block',
  padding: '14px 20px',
  border: 0,
  background: vars.color.ink,
  color: vars.color.onInk,
  fontWeight: 800,
  textDecoration: 'none',
  selectors: {
    '&:hover:not(:disabled)': { background: vars.color.hot, color: vars.color.onHot },
    '&:disabled': { opacity: 0.4, cursor: 'default' },
  },
})

export const buttonLabel = style({ display: 'inline-block' })
