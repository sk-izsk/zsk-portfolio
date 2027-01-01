import { light, vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const filter = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'end',
  gap: '14px 24px',
  margin: '26px 0',
})

export const search = style({
  flex: '1 1 240px',
  maxWidth: 380,
  fontWeight: 800,
})

export const kinds = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
})

export const kind = style({
  position: 'relative',
  padding: '13px 16px',
  border: 0,
  background: vars.color.white,
  color: vars.color.ink,
  fontWeight: 800,
  selectors: {
    '&[aria-pressed="true"], &:hover': { zIndex: 1 },
    '&[aria-pressed="true"]::after': {
      content: '',
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 6,
      background: vars.color.ink,
    },
  },
})

export const allKinds = style({
  background: vars.color.white,
  color: vars.color.ink,
})

export const groupTitle = style({ margin: '44px 0 18px' })

export const empty = style({ padding: '30px 0' })

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
  gap: 8,
})

export const cell = style({
  position: 'relative',
})

export const block = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  width: '100%',
  height: '100%',
  minHeight: 230,
  padding: 22,
  border: 0,
  background: light,
  color: vars.color.ink,
  textAlign: 'left',
  textDecoration: 'none',
  transition: 'transform 0.18s',
  selectors: {
    '&:hover, &:focus-visible': {
      zIndex: 1,
      transform: 'translate(-6px, -6px)',
      boxShadow: `6px 6px 0 ${vars.color.ink}`,
    },
  },
  '@media': {
    [PHONE_QUERY]: { minHeight: 170 },
  },
})

export const blockTitle = style({
  fontSize: 'clamp(23px, 2vw, 30px)',
  lineHeight: 1.05,
  overflowWrap: 'anywhere',
})

export const longTitle = style({
  fontSize: '22px',
  letterSpacing: '-0.02em',
  lineHeight: 1.14,
})

export const blockNote = style({
  marginTop: 'auto',
  fontSize: 15,
})
