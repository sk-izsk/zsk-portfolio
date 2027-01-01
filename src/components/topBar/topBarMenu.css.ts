import * as doorStyles from '@components/door/door.css'
import { vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { globalStyle, style } from '@vanilla-extract/css'

export const menu = style({
  position: 'fixed',
  inset: 0,
  width: '100%',
  maxWidth: 'none',
  height: '100%',
  maxHeight: 'none',
  margin: 0,
  border: 0,
  padding: `76px ${GUTTER} 90px`,
  overflowY: 'auto',
  background: vars.color.wall,
  color: vars.color.ink,
  selectors: {
    '&[open]': {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    },
    '&::backdrop': { background: 'transparent' },
  },
})

globalStyle(`${menu} ${doorStyles.door}`, {
  height: '100%',
  boxShadow: `0 0 0 5px ${vars.color.ink}`,
})
globalStyle(`${menu} ${doorStyles.leafTitle}`, {
  writingMode: 'vertical-rl',
  fontSize: 44,
})
globalStyle(`${menu} ${doorStyles.leafNote}`, { display: 'none' })
globalStyle(`${menu} ${doorStyles.reader}`, { display: 'none' })
globalStyle(`${menu} ${doorStyles.spill}`, { display: 'none' })

export const closeButton = style({
  position: 'absolute',
  right: GUTTER,
  top: 14,
  padding: '11px 14px',
  border: 0,
  background: vars.color.ink,
  color: vars.color.white,
  fontWeight: 600,
})

export const doors = style({
  flex: 1,
  minHeight: 0,
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gridTemplateRows: 'minmax(0, 1fr)',
  gap: 12,
})

export const menuLinks = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0 24px',
})

export const menuLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 44,
  fontWeight: 600,
})
