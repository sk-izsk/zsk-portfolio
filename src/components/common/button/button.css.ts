import { vars } from '@styles/theme.css'
import { style, styleVariants } from '@vanilla-extract/css'

export const button = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  minHeight: '42px',
  padding: '10px 18px',
  borderRadius: vars.radius.sm,
  border: '1px solid transparent',
  fontFamily: vars.font.body,
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: 1.2,
  letterSpacing: '-0.005em',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  transition: `background-color ${vars.motion.fast} ${vars.motion.ease}, border-color ${vars.motion.fast} ${vars.motion.ease}, color ${vars.motion.fast} ${vars.motion.ease}, transform ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:active:not(:disabled)': {
      transform: 'translateY(1px)',
    },
    '&:disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
    },
  },
})

export const variant = styleVariants({
  primary: {
    backgroundColor: vars.color.ink,
    color: vars.color.ground,
    borderColor: vars.color.ink,
    selectors: {
      '&:hover:not(:disabled)': {
        backgroundColor: vars.color.accent,
        borderColor: vars.color.accent,
        color: vars.color.onAccent,
      },
    },
  },
  accent: {
    backgroundColor: vars.color.accent,
    color: vars.color.onAccent,
    borderColor: vars.color.accent,
    selectors: {
      '&:hover:not(:disabled)': {
        backgroundColor: vars.color.accentHover,
        borderColor: vars.color.accentHover,
      },
    },
  },
  secondary: {
    backgroundColor: vars.color.surface,
    color: vars.color.ink,
    borderColor: vars.color.border,
    selectors: {
      '&:hover:not(:disabled)': {
        borderColor: vars.color.borderStrong,
        backgroundColor: vars.color.recessed,
      },
    },
  },
  ghost: {
    backgroundColor: 'transparent',
    color: vars.color.ink,
    borderColor: 'transparent',
    selectors: {
      '&:hover:not(:disabled)': {
        backgroundColor: vars.color.recessed,
      },
    },
  },
})

export const buttonLabel = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
})
