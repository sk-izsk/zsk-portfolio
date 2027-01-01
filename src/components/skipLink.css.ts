import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

export const skipLink = style({
  position: 'fixed',
  top: '12px',
  left: '12px',
  zIndex: 100,
  padding: '10px 16px',
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.ink,
  color: vars.color.ground,
  fontFamily: vars.font.mono,
  fontSize: '13px',
  fontWeight: 500,
  textDecoration: 'none',
  transform: 'translateY(-200%)',
  transition: `transform ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:focus': {
      transform: 'translateY(0)',
    },
  },
})
