import { room, vars } from '@styles/theme.css'
import { NARROW_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const heading = style({
  overflowWrap: 'anywhere',
})

export const titleText = style({
  display: 'block',
  maxWidth: '32em',
  marginTop: 'clamp(14px, 2vw, 22px)',
  fontSize: 'clamp(18px, 1.9vw, 26px)',
  fontWeight: 400,
  lineHeight: 1.35,
  letterSpacing: 0,
  selectors: {
    '&:empty': { display: 'none' },
  },
})

export const back = style({
  display: 'inline-block',
  marginBottom: 'clamp(18px, 2.6vw, 32px)',
})

export const columns = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1.7fr) minmax(0, 1fr)',
  gap: 'clamp(28px, 5vw, 80px)',
  marginTop: 'clamp(30px, 4.5vw, 52px)',
  paddingTop: 'clamp(24px, 3.5vw, 40px)',
  borderTop: `8px solid ${vars.color.ink}`,
  '@media': {
    [NARROW_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const story = style({
  display: 'grid',
  alignContent: 'start',
  gap: 22,
})

export const excerpt = style({
  maxWidth: '32em',
  fontSize: 'clamp(19px, 1.7vw, 23px)',
  lineHeight: 1.4,
})

export const description = style({
  display: 'grid',
  gap: 12,
})

export const highlights = style({
  display: 'grid',
  gap: 14,
  maxWidth: '40em',
  paddingLeft: 20,
  borderLeft: `8px solid ${room}`,
})

export const facts = style({
  display: 'grid',
  alignContent: 'start',
  gap: 14,
  lineHeight: 1.35,
  overflowWrap: 'anywhere',
})

export const links = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '10px 20px',
  marginTop: 4,
})
