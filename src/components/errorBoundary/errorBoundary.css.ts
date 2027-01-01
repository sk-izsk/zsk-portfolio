import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const errorScreen = style({
  display: 'grid',
  placeItems: 'center',
  minHeight: '100dvh',
  padding: 'clamp(20px, 5vw, 72px)',
  background: vars.color.wall,
  color: vars.color.ink,
  fontFamily: vars.font.body,
  fontSize: 17,
  fontWeight: 400,
  lineHeight: 1.5,
})

export const errorInner = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  alignItems: 'center',
  gap: 'clamp(28px, 7vw, 110px)',
  width: '100%',
  maxWidth: 1100,
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      gap: 30,
    },
  },
})

export const errorCopy = style({
  display: 'grid',
  justifyItems: 'start',
  gap: 24,
})

export const errorTitle = style({
  fontSize: 'clamp(44px, 8vw, 120px)',
  fontWeight: 500,
  letterSpacing: '-0.055em',
  lineHeight: 1,
  textWrap: 'balance',
  overflowWrap: 'anywhere',
})

export const errorAdvice = style({
  maxWidth: '30em',
  fontSize: 19,
  lineHeight: 1.5,
})

export const errorDoor = style({
  justifySelf: 'center',
  '@media': {
    [PHONE_QUERY]: { justifySelf: 'start' },
  },
})
