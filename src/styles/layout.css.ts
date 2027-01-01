import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const BAR_HEIGHT = '60px'
export const TRIGGER_OFFSET = 20

export const container = style({
  width: '100%',
  maxWidth: '1200px',
  marginInline: 'auto',
  paddingInline: '48px',
  '@media': {
    '(max-width: 1024px)': {
      paddingInline: '32px',
    },
    [PHONE_QUERY]: {
      paddingInline: '20px',
    },
  },
})

export const visuallyHidden = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
})

export const eyebrow = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  fontFamily: vars.font.mono,
  fontSize: '12px',
  fontWeight: 500,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const lead = style({
  maxWidth: '58ch',
  fontSize: 'clamp(18px, 1.8vw, 22px)',
  fontWeight: 400,
  lineHeight: 1.5,
  color: vars.color.inkSecondary,
  textWrap: 'pretty',
})

export const block = style({
  marginTop: 'clamp(48px, 6vw, 88px)',
  paddingTop: 'clamp(32px, 4vw, 48px)',
  borderTop: `1px solid ${vars.color.border}`,
})

export const blockIntro = style({
  marginTop: '10px',
  maxWidth: '64ch',
  color: vars.color.inkSecondary,
})

export const columns = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.6fr)',
  gap: '24px clamp(24px, 4vw, 64px)',
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const links = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '12px 20px',
  marginTop: '24px',
})

export const field = style({
  display: 'block',
  width: '100%',
  marginTop: '6px',
  padding: '11px 14px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  fontFamily: vars.font.body,
  fontSize: '15px',
  fontWeight: 400,
  lineHeight: 1.5,
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}, background-color ${vars.motion.fast} ${vars.motion.ease}`,
  '::placeholder': {
    color: vars.color.inkMuted,
  },
  selectors: {
    '&:hover': {
      borderColor: vars.color.borderStrong,
    },
    '&:focus-visible': {
      borderColor: vars.color.accent,
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: '1px',
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      fontSize: '16px',
    },
  },
})

export const kindBadgeBase = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '2px 8px',
  borderRadius: vars.radius.xs,
  border: '1px solid transparent',
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.03em',
  lineHeight: 1.4,
  whiteSpace: 'nowrap',
})

export const kindBadge = {
  0: style({
    backgroundColor: vars.kind[0].bg,
    color: vars.kind[0].text,
    borderColor: vars.kind[0].border,
  }),
  1: style({
    backgroundColor: vars.kind[1].bg,
    color: vars.kind[1].text,
    borderColor: vars.kind[1].border,
  }),
  2: style({
    backgroundColor: vars.kind[2].bg,
    color: vars.kind[2].text,
    borderColor: vars.kind[2].border,
  }),
  3: style({
    backgroundColor: vars.kind[3].bg,
    color: vars.kind[3].text,
    borderColor: vars.kind[3].border,
  }),
  4: style({
    backgroundColor: vars.kind[4].bg,
    color: vars.kind[4].text,
    borderColor: vars.kind[4].border,
  }),
  5: style({
    backgroundColor: vars.kind[5].bg,
    color: vars.kind[5].text,
    borderColor: vars.kind[5].border,
  }),
} as Record<number, string>
