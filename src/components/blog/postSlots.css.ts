import { BAR_HEIGHT } from '@styles/layout.css'
import { light, room, vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

const LINE = `8px solid ${vars.color.ink}`
const HOVER_QUERY = '(hover: hover)'

export const slots = style({
  marginTop: 30,
  borderBottom: LINE,
})

export const group = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(120px, 220px) minmax(0, 1fr)',
  gap: '0 clamp(20px, 4vw, 64px)',
  alignItems: 'start',
  '@media': {
    [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const year = style({
  position: 'sticky',
  top: BAR_HEIGHT,
  zIndex: 1,
  padding: '20px 0',
  background: room,
  fontSize: 'clamp(36px, 5.6vw, 84px)',
  fontWeight: 500,
  letterSpacing: '-0.035em',
  lineHeight: 1,
  '@media': {
    [PHONE_QUERY]: { position: 'static', padding: '20px 0 0' },
  },
})

export const slot = style({
  display: 'block',
  borderTop: LINE,
  textDecoration: 'none',
})

export const newest = style({})

export const face = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  gap: 24,
  padding: '20px 0',
  '@media': {
    [PHONE_QUERY]: { flexDirection: 'column', gap: 6 },
  },
})

export const title = style({
  fontSize: 'clamp(23px, 2.7vw, 42px)',
  lineHeight: 1.04,
  overflowWrap: 'anywhere',
})

export const date = style({
  flex: 'none',
  fontWeight: 500,
})

export const gap = style({
  display: 'grid',
  gridTemplateRows: '0fr',
  background: light,
  transition: `grid-template-rows .5s ${vars.ease.swing}`,
  '@media': {
    [HOVER_QUERY]: {
      selectors: {
        [`${slot}:hover &`]: { gridTemplateRows: '1fr' },
        [`${slot}:focus-visible &`]: { gridTemplateRows: '1fr' },
        [`${newest} &`]: { gridTemplateRows: '1fr' },
        [`${slots}:has(${slot}:not(${newest}):hover) ${newest} &`]: {
          gridTemplateRows: '0fr',
        },
        [`${slots}:has(${slot}:not(${newest}):focus-visible) ${newest} &`]: {
          gridTemplateRows: '0fr',
        },
      },
    },
  },
})

export const excerpt = style({
  overflow: 'hidden',
  maxWidth: 'none',
  padding: '0 22px',
  fontSize: 19,
  lineHeight: 1.4,
})

export const excerptText = style({
  display: 'block',
  maxWidth: '40em',
  padding: '22px 0',
})
