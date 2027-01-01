import { vars } from '@styles/theme.css'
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
