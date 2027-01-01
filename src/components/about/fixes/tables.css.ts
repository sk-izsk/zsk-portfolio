import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

const sheet = { background: vars.color.white, color: vars.color.ink } as const

export const list = style({
  ...sheet,
  position: 'relative',
  overflow: 'auto',
})

export const listRow = style({
  position: 'absolute',
  left: 0,
  right: 0,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 12,
  padding: '0 16px',
  fontVariantNumeric: 'tabular-nums',
})
