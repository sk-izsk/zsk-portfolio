import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const breadcrumb = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  marginBottom: '20px',
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  color: vars.color.inkMuted,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      color: vars.color.accent,
      textDecoration: 'underline',
    },
  },
})

export const specBar = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '10px 18px',
  marginBottom: '24px',
  padding: '12px 16px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.recessed,
  fontFamily: vars.font.mono,
  fontSize: '12px',
  color: vars.color.inkSecondary,
})

export const dossierCard = style({
  maxWidth: '820px',
  padding: 'clamp(24px, 3.5vw, 40px)',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  boxShadow: vars.color.shadowSm,
})

export const privateNote = style({
  fontFamily: vars.font.mono,
  fontSize: '12.5px',
  color: vars.color.inkMuted,
})

export const linkText = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  fontSize: '14px',
  fontWeight: 600,
  color: vars.color.accent,
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      textDecoration: 'underline',
    },
  },
})

export const pager = style({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '16px',
  maxWidth: '820px',
  marginTop: '32px',
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: '1fr',
    },
  },
})

export const pagerLink = style({
  display: 'grid',
  gap: '4px',
  padding: '16px 20px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  textDecoration: 'none',
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      borderColor: vars.color.accent,
    },
  },
})

export const pagerLinkNext = style([
  pagerLink,
  {
    textAlign: 'right',
    '@media': {
      [PHONE_QUERY]: {
        textAlign: 'left',
      },
    },
  },
])

export const pagerLabel = style({
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const pagerTitle = style({
  fontFamily: vars.font.display,
  fontSize: '16px',
  fontWeight: 600,
  color: vars.color.ink,
})
