import { vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { style } from '@vanilla-extract/css'

export const footer = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px 28px',
  // Room at the bottom for the Ask AI button.
  padding: `36px ${GUTTER} 100px`,
  background: vars.color.rig,
  color: vars.color.onRig,
})

export const footerName = style({ marginRight: 'auto' })
