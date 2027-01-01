import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

const PURPLE = `color-mix(in srgb, ${vars.room.desk} 60%, ${vars.room.contact})`

export const swatch = style({
  display: 'inline-block',
  flex: 'none',
  width: 18,
  height: 18,
  marginRight: 8,
  border: `2px solid ${vars.color.ink}`,
  selectors: {
    '&[data-tone="green"]': { background: vars.room.blog },
    '&[data-tone="purple"]': { background: PURPLE },
    '&[data-tone="orange"]': { background: vars.room.about },
  },
})

export const apps = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 14,
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const app = style({
  display: 'grid',
  justifyItems: 'start',
  alignContent: 'space-between',
  gap: 12,
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: '1fr auto', alignItems: 'center' },
  },
})

export const appName = style({
  fontSize: 19,
  fontWeight: 500,
  lineHeight: 1.2,
  overflowWrap: 'anywhere',
})

export const appButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 44,
  padding: '12px 16px',
  background: vars.color.white,
  color: vars.color.ink,
  fontWeight: 600,
  lineHeight: 1.2,
  selectors: {
    '&[data-tone="green"]': { background: vars.room.blog },
    '&[data-tone="purple"]': { background: PURPLE },
    '&[data-tone="orange"]': { background: vars.room.about },
  },
})
