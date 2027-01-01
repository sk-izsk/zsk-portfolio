import { BAR_HEIGHT } from '@styles/layout.css'
import { vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { NARROW_QUERY, PHONE_QUERY, REDUCED_MOTION_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const hall = style({
  position: 'relative',
  height: `calc(100svh - ${BAR_HEIGHT})`,
  minHeight: `calc(640px - ${BAR_HEIGHT})`,
  overflow: 'hidden',
  '@media': {
    // On a short phone the page scrolls a little, so the badge has room between text and doors.
    [NARROW_QUERY]: { minHeight: `calc(760px - ${BAR_HEIGHT})` },
  },
  background: `linear-gradient(${vars.color.wall} 0 84%, ${vars.color.floor} 84%)`,
  selectors: {
    '&::after': {
      content: '',
      position: 'absolute',
      inset: 'auto 0 16% 0',
      height: 12,
      background: vars.color.wallLow,
    },
  },
})

export const sayTitle = style({
  position: 'relative',
  zIndex: 1,
  margin: `calc(clamp(84px, 11.5vh, 132px) - ${BAR_HEIGHT}) ${GUTTER} 0`,
  maxWidth: 'min(68vw, 1180px)',
  fontSize: 'clamp(40px, min(5.3vw, 9.4vh), 104px)',
  fontWeight: 500,
  letterSpacing: '-0.035em',
  lineHeight: 1,
  '@media': {
    [NARROW_QUERY]: {
      margin: `calc(82px - ${BAR_HEIGHT}) ${GUTTER} 0`,
      maxWidth: 'none',
      fontSize: 'clamp(34px, 11vw, 68px)',
    },
  },
})

export const say = style({
  position: 'static',
  padding: `clamp(10px, 2vh, 20px) ${GUTTER} 0`,
  '@media': {
    [NARROW_QUERY]: {
      position: 'relative',
      padding: `10px ${GUTTER} 0`,
    },
  },
})

export const sayText = style({
  position: 'relative',
  zIndex: 1,
  maxWidth: 'min(46em, 68vw)',
  fontSize: 'clamp(16px, 1.25vw, 21px)',
  lineHeight: 1.4,
  '@media': {
    [NARROW_QUERY]: {
      maxWidth: 'none',
      fontSize: 16,
    },
  },
})

export const more = style({
  '@media': {
    [NARROW_QUERY]: { display: 'none' },
  },
})

export const doors = style({
  position: 'absolute',
  zIndex: 2,
  left: GUTTER,
  right: GUTTER,
  bottom: '16%',
  height: 'clamp(230px, 42vh, 560px)',
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: 'clamp(12px, 5vw, 84px)',
  paddingRight: 'clamp(262px, 21vw, 340px)',
  '@media': {
    [NARROW_QUERY]: {
      paddingRight: 0,
      gap: 16,
      height: '34vh',
    },
    [PHONE_QUERY]: { height: 'min(27vh, 225px)' },
  },
})

export const strap = style({
  position: 'absolute',
  inset: 0,
  zIndex: 5,
  width: '100%',
  height: '100%',
  pointerEvents: 'none',
})

export const strapPath = style({
  fill: 'none',
  stroke: vars.color.ink,
  strokeWidth: 9,
  strokeLinejoin: 'round',
})

export const strapFallback = style({
  position: 'absolute',
  zIndex: 5,
  top: 0,
  left: 'calc(100% - max(166px, 13.5vw) - 4.5px)',
  width: 9,
  height: 'calc(37% + 6px)',
  background: vars.color.ink,
  pointerEvents: 'none',
  '@media': {
    [NARROW_QUERY]: {
      top: 'calc(100% + 10px)',
      left: 'calc(68% - 4.5px)',
      height: 34,
    },
  },
})

export const badge = style({
  position: 'absolute',
  zIndex: 6,
  left: 'calc(100% - max(166px, 13.5vw) - 94px)',
  top: 'calc(37% - 10px)',
  width: 188,
  height: 266,
  background: vars.color.white,
  touchAction: 'none',
  cursor: 'grab',
  userSelect: 'none',
  transformOrigin: '50% 0',
  boxShadow: `0 18px 30px -12px color-mix(in srgb, ${vars.color.ink} 40%, transparent)`,
  borderRadius: 14,
  padding: '30px 14px 14px',
  willChange: 'transform',
  selectors: {
    '&:active': { cursor: 'grabbing' },
    '&::before': {
      content: '',
      position: 'absolute',
      left: '50%',
      top: 10,
      width: 44,
      height: 9,
      marginLeft: -22,
      borderRadius: 9,
      background: vars.color.wall,
    },
  },
  '@media': {
    [NARROW_QUERY]: {
      left: 'calc(68% - 48px)',
      top: 'calc(100% + 28px)',
      width: 96,
      height: 112,
      padding: '20px 7px 7px',
      borderRadius: 10,
      selectors: {
        '&::before': {
          top: 7,
          width: 28,
          marginLeft: -14,
          height: 6,
        },
      },
    },
    [REDUCED_MOTION_QUERY]: {
      touchAction: 'auto',
      cursor: 'default',
    },
  },
})

export const badgeImage = style({
  display: 'block',
  width: '100%',
  height: 136,
  objectFit: 'contain',
  background: vars.room.contact,
  borderRadius: 6,
  pointerEvents: 'none',
  '@media': {
    [NARROW_QUERY]: { height: 54 },
  },
})

export const badgeName = style({
  display: 'block',
  marginTop: 12,
  fontWeight: 600,
  fontSize: 19,
  letterSpacing: '-0.02em',
  lineHeight: 1.1,
  '@media': {
    [NARROW_QUERY]: {
      marginTop: 6,
      fontSize: 11.5,
    },
  },
})

export const badgeJob = style({
  display: 'block',
  marginTop: 3,
  fontSize: 14,
  lineHeight: 1.3,
  '@media': {
    [NARROW_QUERY]: { display: 'none' },
  },
})

export const tip = style({
  position: 'absolute',
  zIndex: 4,
  right: GUTTER,
  bottom: '5.2%',
  maxWidth: 270,
  textAlign: 'right',
  fontSize: 15,
  '@media': {
    [NARROW_QUERY]: {
      left: GUTTER,
      right: 'auto',
      textAlign: 'left',
      bottom: '3%',
    },
  },
})
