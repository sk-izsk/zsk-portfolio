import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const session = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  alignItems: 'center',
  gap: 28,
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const dial = style({
  display: 'block',
  width: '100%',
  maxWidth: 280,
  margin: 'auto',
})

export const dialTrack = style({
  fill: 'none',
  stroke: `color-mix(in srgb, ${vars.color.white} 12%, ${vars.color.ink})`,
  strokeWidth: 24,
})

export const dialArc = style({
  fill: 'none',
  stroke: vars.color.allowed,
  strokeWidth: 24,
})

export const dialArcLow = style({ stroke: vars.color.refused })

export const dialText = style({
  fill: vars.color.white,
  fontSize: 50,
  fontWeight: 500,
})

export const status = style({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
})

export const lamp = style({
  flex: 'none',
  width: 14,
  height: 14,
  borderRadius: '50%',
})

export const lampAllowed = style({ background: vars.color.allowed })
export const lampRefused = style({ background: vars.color.refused })

export const state = style({
  fontSize: 'clamp(24px, 2.5vw, 36px)',
  fontWeight: 500,
  letterSpacing: '-0.03em',
  lineHeight: 1.05,
})

export const signIn = style({
  marginTop: 18,
  minHeight: 44,
  padding: '14px 20px',
  border: 0,
  background: vars.color.white,
  color: vars.color.ink,
  fontWeight: 600,
})
