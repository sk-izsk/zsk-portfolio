import { vars } from '@styles/theme.css'
import { keyframes, style } from '@vanilla-extract/css'

const fade = keyframes({ from: { opacity: 0.95 }, to: { opacity: 0 } })

export const fields = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 8,
})

export const field = style({
  position: 'relative',
  display: 'block',
})

export const fieldLabel = style({
  position: 'absolute',
  top: 7,
  left: 12,
  color: vars.color.ink,
  fontSize: 13,
  fontWeight: 500,
  lineHeight: 1.1,
})

export const fieldInput = style({
  width: '100%',
  height: 50,
  padding: '18px 12px 2px',
  border: 0,
  borderRadius: 0,
  background: vars.color.white,
  color: vars.color.ink,
  fontSize: 16,
  fontWeight: 400,
})

export const flash = style({
  position: 'absolute',
  inset: 0,
  background: vars.color.refused,
  opacity: 0,
  pointerEvents: 'none',
  animation: `${fade} 0.5s ease-out`,
})

export const softFlash = style([flash, { background: vars.light.about }])
