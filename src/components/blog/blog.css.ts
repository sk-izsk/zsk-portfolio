import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const introBar = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '16px 24px',
  marginBottom: '28px',
  paddingBottom: '24px',
  borderBottom: `1px solid ${vars.color.border}`,
})

export const introText = style({
  maxWidth: '58ch',
  fontSize: '17px',
  lineHeight: 1.55,
  color: vars.color.inkSecondary,
})

export const externalLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  fontFamily: vars.font.mono,
  fontSize: '13px',
  fontWeight: 500,
  color: vars.color.accent,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      textDecoration: 'underline',
    },
  },
})

export const ledger = style({
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  overflow: 'hidden',
})

export const rowItem = style({
  borderBottom: `1px solid ${vars.color.border}`,
  selectors: {
    '&:last-child': {
      borderBottom: 'none',
    },
  },
})

export const rowLink = style({
  display: 'grid',
  gridTemplateColumns: '88px minmax(0, 1fr) auto',
  alignItems: 'start',
  gap: '12px 24px',
  padding: '22px 24px',
  color: vars.color.ink,
  textDecoration: 'none',
  transition: `background-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.recessed,
    },
  },
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      gap: '10px',
    },
    [PHONE_QUERY]: {
      padding: '18px 16px',
    },
  },
})

export const issueCol = style({
  display: 'grid',
  gap: '4px',
  fontFamily: vars.font.mono,
})

export const issueNum = style({
  fontSize: '14px',
  fontWeight: 600,
  color: vars.color.accent,
})

export const issueDate = style({
  fontSize: '11.5px',
  color: vars.color.inkMuted,
})

export const contentCol = style({
  display: 'grid',
  gap: '8px',
})

export const rowTitle = style({
  fontFamily: vars.font.display,
  fontSize: 'clamp(18px, 1.8vw, 22px)',
  fontWeight: 600,
  letterSpacing: '-0.02em',
  lineHeight: 1.22,
  color: vars.color.ink,
})

export const rowExcerpt = style({
  maxWidth: '68ch',
  fontSize: '14.5px',
  lineHeight: 1.55,
  color: vars.color.inkSecondary,
})

export const tagRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
  paddingTop: '2px',
})

export const tagChip = style({
  padding: '2px 7px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.xs,
  backgroundColor: vars.color.ground,
  fontFamily: vars.font.mono,
  fontSize: '11px',
  color: vars.color.inkSecondary,
})

export const metaCol = style({
  display: 'grid',
  justifyItems: 'end',
  gap: '8px',
  '@media': {
    [NARROW_QUERY]: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
  },
})

export const readHint = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  color: vars.color.inkMuted,
})
