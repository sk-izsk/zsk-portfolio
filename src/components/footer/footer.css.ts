import { globalStyle, style } from '@vanilla-extract/css'
import { PALETTE } from '@utils/palette'

export const footer = style({
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  alignItems: 'end',
  gap: '24px 32px',
  padding: 'clamp(34px, 5vw, 68px) 5vw',
  background: PALETTE.blue,
  color: PALETTE.bone,
})

export const footerName = style({
  gridColumn: '1 / -1',
  fontSize: 'clamp(32px, 5vw, 68px)',
  fontWeight: 800,
  letterSpacing: '-0.065em',
  lineHeight: 0.95,
})

export const footerLinks = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px 26px',
  fontSize: 14,
  fontWeight: 650,
})

globalStyle(`${footerLinks} a`, { textUnderlineOffset: 5, textDecorationThickness: 1 })
globalStyle(`${footerLinks} a:focus-visible`, { outlineColor: PALETTE.acid })

export const footerNote = style({
  justifySelf: 'end',
  color: PALETTE.acid,
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 12,
  textAlign: 'right',
})
