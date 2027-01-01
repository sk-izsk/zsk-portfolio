import { PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

export const bar = style({
  position: 'relative',
  zIndex: 5,
  display: 'grid',
  gridTemplateColumns: '1fr auto 1fr',
  alignItems: 'center',
  gap: 28,
  minHeight: 78,
  padding: '14px 5vw',
  borderBottom: '1px solid #d7d5cd',
  background: '#f8f7f2',
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: '1fr auto',
      gap: '10px 20px',
      padding: '14px 20px 0',
    },
  },
})

export const brand = style({
  display: 'inline-flex',
  width: 'fit-content',
  alignItems: 'center',
  gap: 9,
  color: '#171714',
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: 15,
  fontWeight: 800,
  letterSpacing: '-0.04em',
  textDecoration: 'none',
})

export const mark = style({ width: 26, height: 26, color: '#203bdc' })

export const nav = style({
  display: 'flex',
  alignItems: 'center',
  gap: 'clamp(14px, 2.5vw, 36px)',
  '@media': {
    [PHONE_QUERY]: {
      gridColumn: '1 / -1',
      gridRow: 2,
      width: '100%',
      justifyContent: 'space-between',
      gap: 12,
      overflowX: 'auto',
      scrollbarWidth: 'none',
      paddingBottom: 11,
    },
  },
})

const link = {
  position: 'relative' as const,
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 32,
  color: '#171714',
  fontSize: 14,
  fontWeight: 650,
  textDecoration: 'none',
  whiteSpace: 'nowrap' as const,
  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      right: 0,
      bottom: 1,
      left: 0,
      height: 2,
      background: '#203bdc',
      transform: 'scaleX(0)',
      transformOrigin: 'left center',
      transition: 'transform 180ms ease',
    },
    '&:hover::after, &[aria-current="page"]::after': { transform: 'scaleX(1)' },
    '&:focus-visible': { outline: '3px solid #203bdc', outlineOffset: 4 },
  },
} as const

export const navLink = style(link)
export const language = style({
  ...link,
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
})
// Kept as aliases while older menu components remain in the tree.
export const barItem = navLink
export const menuButton = style({ display: 'none' })

export const controls = style({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: 22,
  '@media': { [PHONE_QUERY]: { gridColumn: 2, gridRow: 1, gap: 16 } },
})

export const resume = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 10,
  minHeight: 40,
  padding: '0 14px',
  background: '#171714',
  color: '#f8f7f2',
  fontSize: 13,
  fontWeight: 700,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  selectors: {
    '&:focus-visible': { outline: '3px solid #203bdc', outlineOffset: 3 },
  },
})

export const resumeArrow = style({
  display: 'inline-block',
  transition: 'transform 180ms ease',
  selectors: { [`${resume}:hover &`]: { transform: 'translate(4px, -4px)' } },
})
