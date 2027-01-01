import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

const sheet = { background: vars.color.white, color: vars.color.ink } as const

export const emails = style({
  display: 'grid',
  alignContent: 'start',
  gap: 8,
})

export const emailsTitle = style({
  marginBottom: 6,
  fontWeight: 600,
})

export const email = style({
  display: 'flex',
  alignItems: 'stretch',
  gap: 8,
})

export const emailText = style({
  ...sheet,
  flex: 1,
  display: 'block',
  minWidth: 0,
  minHeight: 44,
  padding: '13px 12px',
  border: 0,
  borderRadius: 0,
  fontSize: 17,
  lineHeight: 1.5,
  overflowWrap: 'anywhere',
  '@media': {
    [PHONE_QUERY]: { fontSize: 16 },
  },
})

export const emailDelete = style({
  flex: 'none',
  minHeight: 44,
  padding: '13px 12px',
  border: 0,
  background: vars.color.white,
  color: vars.color.ink,
  fontWeight: 600,
  lineHeight: 1.2,
})
