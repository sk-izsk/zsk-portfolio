import { columns } from '@styles/layout.css'
import { vars } from '@styles/theme.css'
import { NARROW_QUERY, PHONE_QUERY } from '@utils/media'
import { style } from '@vanilla-extract/css'

const LINE = `2px solid ${vars.color.line}`
const cellPadding = '16px 24px 16px 0'

export const table = style({
  width: '100%',
  marginTop: 26,
  borderCollapse: 'collapse',
  tableLayout: 'fixed',
  textAlign: 'left',
  '@media': {
    // Too narrow for three columns: every row turns into a small list.
    [NARROW_QUERY]: { display: 'block' },
  },
})

export const tableHead = style({
  '@media': {
    [NARROW_QUERY]: { display: 'none' },
  },
})

export const tableRow = style({
  borderTop: LINE,
  '@media': {
    [NARROW_QUERY]: { display: 'block', padding: '16px 0' },
  },
})

export const tableCell = style({
  padding: cellPadding,
  verticalAlign: 'top',
  '@media': {
    [NARROW_QUERY]: { display: 'block', padding: 0 },
  },
})

export const tableResult = style([tableCell, { fontWeight: 800 }])

export const cellLabel = style({
  display: 'none',
  fontWeight: 500,
  '@media': {
    [NARROW_QUERY]: { display: 'inline' },
  },
})

export const entries = style({ marginTop: 26 })

export const entry = style([columns, { padding: '32px 0', borderTop: LINE }])

export const entryDetail = style({ marginTop: 4 })

export const summary = style({
  display: 'grid',
  gap: 10,
  maxWidth: '62ch',
  marginTop: 14,
})

export const months = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(12, 13px)',
  alignContent: 'start',
  gap: 4,
})

export const month = style({
  width: 13,
  height: 13,
  borderRadius: '50%',
  background: vars.color.ink,
})

export const serviceList = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '36px clamp(24px, 4vw, 64px)',
  marginTop: 28,
  '@media': {
    [NARROW_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const serviceText = style({ marginTop: 10 })

export const skills = style({
  marginTop: 26,
  borderBottom: LINE,
})

export const skillGroup = style([
  columns,
  {
    rowGap: 4,
    padding: '16px 0',
    borderTop: LINE,
    '@media': {
      // Wide enough for two columns a bit longer than the other lists.
      [NARROW_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)' },
      [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)' },
    },
  },
])

export const skillTitle = style({ fontWeight: 800 })
export const skillItems = style({ maxWidth: '66ch' })
