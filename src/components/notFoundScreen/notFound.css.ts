import { vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const wall = style({
  minHeight: 'calc(100dvh - 64px)',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  gridTemplateAreas: '"title door" "copy door"',
  alignItems: 'center',
  alignContent: 'center',
  background: vars.color.wall,
  columnGap: 'clamp(28px, 7vw, 110px)',
  rowGap: 'clamp(20px, 3vw, 36px)',
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      gridTemplateAreas: '"title" "door" "copy"',
      justifyItems: 'start',
      rowGap: 26,
    },
  },
})

export const title = style({
  gridArea: 'title',
  alignSelf: 'end',
  overflowWrap: 'anywhere',
  '@media': {
    [PHONE_QUERY]: { alignSelf: 'start' },
  },
})

export const door = style({
  gridArea: 'door',
  justifySelf: 'center',
  '@media': {
    [PHONE_QUERY]: { justifySelf: 'start' },
  },
})

export const copy = style({
  gridArea: 'copy',
  alignSelf: 'start',
  display: 'grid',
  justifyItems: 'start',
  gap: 24,
  maxWidth: '30em',
  fontSize: 19,
  lineHeight: 1.5,
})

export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 12,
})
