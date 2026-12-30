import { BAR_HEIGHT } from '@styles/layout.css'
import { vars } from '@styles/theme.css'
import { NARROW_QUERY } from '@utils/media'
import { GUTTER } from '@utils/gutter'
import { style } from '@vanilla-extract/css'

export const bar = style({
  position: 'sticky',
  top: 0,
  zIndex: 5,
  display: 'flex',
  alignItems: 'center',
  gap: 26,
  height: BAR_HEIGHT,
  padding: `0 ${GUTTER}`,
  background: vars.color.ground,
})

export const barItem = style({
  padding: '6px 0',
  border: 0,
  borderBottom: '4px solid transparent',
  background: 'none',
  fontWeight: 800,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  position: 'relative',
  selectors: {
    '&:hover': { borderColor: vars.color.soft },
    '&[aria-current]': { borderColor: 'transparent' },
    // Not the border itself, because the line slides between the pages. See useMarkGlide.ts.
    '&[aria-current]::after': {
      content: '',
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: -4,
      height: 4,
      background: vars.color.hot,
    },
  },
})

export const wideOnly = style({
  display: 'flex',
  flex: 1,
  gap: 26,
  '@media': {
    [NARROW_QUERY]: { display: 'none' },
  },
})

export const nav = style({
  display: 'flex',
  gap: 26,
})

export const controls = style({
  display: 'flex',
  gap: 22,
  marginLeft: 'auto',
})

export const menuButton = style({
  display: 'none',
  marginLeft: 'auto',
  padding: '9px 16px',
  border: 0,
  background: vars.color.ink,
  color: vars.color.onInk,
  fontWeight: 800,
  '@media': {
    [NARROW_QUERY]: { display: 'block' },
  },
})
