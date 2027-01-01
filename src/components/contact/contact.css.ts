import { heading, scaled } from '@styles/heading'
import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { globalStyle, style } from '@vanilla-extract/css'

export const mail = style({
  ...heading,
  display: 'block',
  width: 'fit-content',
  maxWidth: '100%',
  fontSize: scaled('clamp(18px, 2.5vw, 40px)'),
  whiteSpace: 'nowrap',
  '@media': { [PHONE_QUERY]: { fontSize: scaled('6vw') } },
  letterSpacing: '-0.04em',
  overflowWrap: 'anywhere',
  textDecorationThickness: '0.06em',
  textUnderlineOffset: '0.14em',
})
export const formIntro = style({ marginTop: 16, maxWidth: '44ch' })
export const form = style({ display: 'grid', gap: 18, maxWidth: 640 })
export const label = style({ fontWeight: 700 })
export const error = style({ marginTop: 8, fontWeight: 500 })
export const contactLayout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, .9fr) minmax(0, 1.1fr)',
  gap: 'clamp(42px, 8vw, 120px)',
  alignItems: 'start',
  marginTop: 24,
  '@media': { [PHONE_QUERY]: { gridTemplateColumns: '1fr', gap: 54 } },
})
export const contactInfo = style({ display: 'grid', alignContent: 'start', gap: 20 })
export const links = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '12px 20px',
  alignItems: 'center',
})
export const formBlock = style({
  marginTop: 0,
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: 18,
})
export const formTitle = style({
  ...heading,
  fontSize: scaled('clamp(28px, 3.2vw, 44px)'),
  margin: 0,
})

// ContactForm keeps the service validation and field order, while the page provides its two-column layout.
globalStyle(`${form} input:not([type]), ${form} input[type=email], ${form} textarea`, {
  border: '1px solid #76766f',
  background: vars.color.paper,
  padding: '12px 14px',
})
globalStyle(`${form} input:focus-visible, ${form} textarea:focus-visible`, {
  outlineColor: vars.color.ring,
})
