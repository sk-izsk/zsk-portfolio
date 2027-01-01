import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const ride = style({
  display: 'grid',
  gridTemplateColumns: 'clamp(74px, 17vw, 250px) minmax(0, 1fr)',
  gap: 'clamp(20px, 6vw, 110px)',
  marginTop: 56,
})

export const shaft = style({
  position: 'relative',
  background: vars.color.ink,
})

export const cab = style({
  position: 'sticky',
  top: 'calc(50vh - 130px)',
  display: 'grid',
  placeItems: 'end center',
  height: 'clamp(150px, 22vw, 300px)',
  margin: '0 8px',
  background: vars.light.about,
  overflow: 'hidden',
  selectors: {
    '&::before': {
      content: '',
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      width: '50%',
      background: vars.color.white,
      boxShadow: `inset -1px 0 ${vars.color.ink}`,
      transform: 'translateX(-88%)',
      transition: `transform .55s ${vars.ease.heavy}`,
      zIndex: 1,
    },
    '&::after': {
      content: '',
      position: 'absolute',
      top: 0,
      bottom: 0,
      right: 0,
      width: '50%',
      background: vars.color.white,
      boxShadow: `inset 1px 0 ${vars.color.ink}`,
      transform: 'translateX(88%)',
      transition: `transform .55s ${vars.ease.heavy}`,
      zIndex: 1,
    },
    '&[data-open="false"]::before': { transform: 'none' },
    '&[data-open="false"]::after': { transform: 'none' },
  },
})

export const face = style({
  width: '78%',
  maxHeight: '80%',
  objectFit: 'contain',
})

export const sign = style({
  position: 'absolute',
  top: 10,
  left: '50%',
  zIndex: 2,
  padding: '3px 8px',
  background: vars.color.ink,
  color: vars.color.white,
  fontSize: 13,
  fontWeight: 600,
  lineHeight: 1.2,
  letterSpacing: '-0.01em',
  transform: 'translateX(-50%)',
})

export const floors = style({ display: 'grid' })

export const floor = style({
  position: 'relative',
  display: 'grid',
  alignContent: 'center',
  minHeight: '72vh',
  padding: '34px 0',
  borderTop: `8px solid ${vars.color.ink}`,
  '@media': {
    [PHONE_QUERY]: { minHeight: '60vh' },
  },
})

export const marker = style({
  position: 'absolute',
  top: '50%',
  left: 0,
  width: 1,
  height: 1,
  pointerEvents: 'none',
})

export const when = style({ fontWeight: 500 })

export const company = style({
  margin: '8px 0 10px',
  fontSize: 'clamp(34px, 5.4vw, 84px)',
  overflowWrap: 'anywhere',
})

export const summary = style({
  display: 'grid',
  gap: 10,
  maxWidth: '36em',
  marginTop: 14,
  fontSize: 'clamp(17px, 1.45vw, 22px)',
  lineHeight: 1.42,
})
