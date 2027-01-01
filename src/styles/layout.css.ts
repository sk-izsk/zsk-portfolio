import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const BAR_HEIGHT = '64px'

export const visuallyHidden = style({
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
})

export const lead = style({
  maxWidth: '25em',
  fontSize: 'clamp(25px, 3.1vw, 44px)',
  fontWeight: 800,
  lineHeight: 1.14,
  letterSpacing: '-0.03em',
  textWrap: 'pretty',
})

export const belowTitle = style({ marginTop: 26 })

export const block = style({
  marginTop: 'clamp(80px, 10vw, 150px)',
})

export const blockIntro = style({
  marginTop: 12,
  maxWidth: '66ch',
})

export const links = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '12px 28px',
  marginTop: 28,
})

export const field = style({
  display: 'block',
  width: '100%',
  marginTop: 8,
  padding: '13px 16px',
  border: 0,
  borderRadius: 0,
  background: vars.color.white,
  color: vars.color.ink,
  fontWeight: 500,
  '::placeholder': { color: 'inherit', opacity: 0.7 },
  '@media': {
    // Below 16px, iPhones zoom the page in when a field gets focus.
    [PHONE_QUERY]: { fontSize: 16 },
  },
})
