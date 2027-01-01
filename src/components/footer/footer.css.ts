import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const footer = style({
  borderTop: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.surface,
  color: vars.color.inkSecondary,
})

export const footerInner = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr)',
  gap: '32px clamp(24px, 4vw, 64px)',
  width: '100%',
  maxWidth: '1200px',
  marginInline: 'auto',
  paddingInline: '48px',
  paddingBlock: '48px',
  '@media': {
    '(max-width: 1024px)': {
      paddingInline: '32px',
    },
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      gap: '28px',
    },
    [PHONE_QUERY]: {
      paddingInline: '20px',
      paddingTop: '36px',
      paddingBottom: '92px',
    },
  },
})

export const brandBlock = style({
  display: 'grid',
  alignContent: 'start',
  gap: '8px',
})

export const footerName = style({
  fontFamily: vars.font.display,
  fontSize: '18px',
  fontWeight: 700,
  letterSpacing: '-0.02em',
  color: vars.color.ink,
})

export const footerMeta = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  color: vars.color.inkMuted,
})

export const footerColTitle = style({
  marginBottom: '12px',
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const footerList = style({
  display: 'grid',
  gap: '8px',
})

export const footerLink = style({
  display: 'inline-flex',
  alignItems: 'center',
  width: 'fit-content',
  fontSize: '14px',
  color: vars.color.inkSecondary,
  textDecoration: 'none',
  transition: `color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      color: vars.color.accent,
      textDecoration: 'underline',
    },
  },
})
