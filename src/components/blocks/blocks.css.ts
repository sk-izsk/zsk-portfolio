import { light, vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const filter = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'end',
  gap: '14px 30px',
  margin: '40px 0 26px',
})

export const search = style({
  fontWeight: 500,
})

export const searchField = style({
  display: 'block',
  marginTop: 6,
  width: 'min(320px, 86vw)',
  height: 52,
  padding: '0 16px',
  border: 0,
  background: vars.color.white,
  color: vars.color.ink,
  font: 'inherit',
  '::placeholder': { color: 'inherit', opacity: 0.7 },
  '@media': {
    [PHONE_QUERY]: { fontSize: 16 },
  },
})

export const kinds = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 4,
  '@media': {
    [PHONE_QUERY]: {
      flexWrap: 'nowrap',
      overflowX: 'auto',
      width: `calc(100% + ${GUTTER})`,
      marginRight: `calc(${GUTTER} * -1)`,
      paddingRight: GUTTER,
      scrollbarWidth: 'none',
      selectors: {
        '&::-webkit-scrollbar': { display: 'none' },
      },
    },
  },
})

export const kind = style({
  flex: 'none',
  height: 52,
  padding: '0 16px',
  border: 0,
  background: 'transparent',
  color: vars.color.ink,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  selectors: {
    '&[aria-pressed="true"]': {
      background: vars.color.ink,
      color: vars.color.white,
    },
  },
})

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
