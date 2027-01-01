import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { globalStyle, style } from '@vanilla-extract/css'

export const panel = style({
  position: 'fixed',
  top: 0,
  right: 0,
  bottom: 0,
  zIndex: 60,
  width: 'min(100vw, 430px)',
  height: '100dvh',
  display: 'flex',
  flexDirection: 'column',
  borderLeft: `1px solid ${vars.color.borderStrong}`,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  boxShadow: vars.color.shadowLg,
  transform: 'translateX(100%)',
  opacity: 0,
  visibility: 'hidden',
  pointerEvents: 'none',
  transition: `transform ${vars.motion.normal} ${vars.motion.ease}, opacity ${vars.motion.fast} ${vars.motion.ease}, visibility ${vars.motion.normal}`,
  selectors: {
    '&[data-open]': {
      transform: 'translateX(0)',
      opacity: 1,
      visibility: 'visible',
      pointerEvents: 'auto',
    },
  },
  '@media': {
    [PHONE_QUERY]: {
      width: '100vw',
      borderLeft: 0,
    },
  },
})

globalStyle(`html:has(${panel}[data-open])`, {
  '@media': {
    [PHONE_QUERY]: {
      overflow: 'hidden',
    },
  },
})

export const closeButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '32px',
  height: '32px',
  marginLeft: 'auto',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}, background-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover': {
      borderColor: vars.color.accent,
      backgroundColor: vars.color.accentSoft,
      color: vars.color.accentSoftInk,
    },
  },
})
