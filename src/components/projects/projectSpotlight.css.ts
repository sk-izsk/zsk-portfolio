import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const spotlight = style({
  marginBottom: 'clamp(40px, 5vw, 60px)',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.surface,
  boxShadow: vars.color.shadowSm,
  overflow: 'hidden',
})

export const spotlightTop = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  padding: '10px 20px',
  borderBottom: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.recessed,
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  color: vars.color.inkMuted,
})

export const spotlightGrid = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 260px) minmax(0, 1fr)',
  '@media': {
    [NARROW_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  },
})

export const tabList = style({
  display: 'flex',
  flexDirection: 'column',
  borderRight: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.ground,
  '@media': {
    [NARROW_QUERY]: {
      flexDirection: 'row',
      overflowX: 'auto',
      borderRight: 'none',
      borderBottom: `1px solid ${vars.color.border}`,
    },
  },
})

export const tabButton = style({
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  width: '100%',
  padding: '13px 16px',
  border: 0,
  borderBottom: `1px solid ${vars.color.border}`,
  backgroundColor: 'transparent',
  color: vars.color.inkSecondary,
  textAlign: 'left',
  fontSize: '14px',
  fontWeight: 500,
  transition: `background-color ${vars.motion.fast} ${vars.motion.ease}, color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:last-child': {
      borderBottom: 'none',
    },
    '&:hover': {
      backgroundColor: vars.color.recessed,
      color: vars.color.ink,
    },
    '&[aria-pressed="true"]': {
      backgroundColor: vars.color.accentSoft,
      color: vars.color.accentSoftInk,
      fontWeight: 600,
    },
  },
  '@media': {
    [NARROW_QUERY]: {
      width: 'auto',
      flexShrink: 0,
      whiteSpace: 'nowrap',
      borderBottom: 'none',
      borderRight: `1px solid ${vars.color.border}`,
      selectors: {
        '&:last-child': {
          borderRight: 'none',
        },
      },
    },
  },
})

export const tabIndex = style({
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 600,
  color: vars.color.inkMuted,
  selectors: {
    '[aria-pressed="true"] &': {
      color: vars.color.accentSoftInk,
    },
  },
})

export const panel = style({
  display: 'grid',
  alignContent: 'space-between',
  gap: '20px',
  padding: 'clamp(22px, 3vw, 32px)',
  '@media': {
    [PHONE_QUERY]: {
      padding: '18px',
    },
  },
})

export const panelContent = style({
  display: 'grid',
  gap: '12px',
})

export const panelMeta = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '10px',
})

export const panelNote = style({
  fontFamily: vars.font.mono,
  fontSize: '12px',
  color: vars.color.inkMuted,
})

export const panelTitle = style({
  fontFamily: vars.font.display,
  fontSize: 'clamp(22px, 2.5vw, 30px)',
  fontWeight: 700,
  letterSpacing: '-0.025em',
  lineHeight: 1.15,
  color: vars.color.ink,
})

export const panelExcerpt = style({
  maxWidth: '64ch',
  fontSize: '15.5px',
  lineHeight: 1.6,
  color: vars.color.inkSecondary,
})

export const highlights = style({
  display: 'grid',
  gap: '6px',
  paddingLeft: '18px',
  listStyleType: 'disc',
  fontSize: '14.5px',
  lineHeight: 1.5,
  color: vars.color.inkSecondary,
})

export const panelFooter = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '12px',
  paddingTop: '16px',
  borderTop: `1px solid ${vars.color.border}`,
})

export const tagRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '6px',
})

export const tagChip = style({
  padding: '2px 8px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.xs,
  backgroundColor: vars.color.ground,
  fontFamily: vars.font.mono,
  fontSize: '11px',
  color: vars.color.inkSecondary,
})
