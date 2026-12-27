import { globalStyle, style } from '@vanilla-extract/css'

// The About sheet: numbered sections on the paper, like a spec sheet's clauses.
export const section = style({
  marginTop: 'clamp(48px, 6vw, 88px)',
})

export const heading = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: 14,
  fontSize: 'clamp(22px, 2.4vw, 30px)',
  paddingBottom: 10,
  borderBottom: '1px solid var(--ds-line)',
})

export const headingNumber = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  fontWeight: 500,
  color: 'var(--ds-accent)',
  flexShrink: 0,
})

export const intro = style({
  marginTop: 14,
  maxWidth: '62ch',
  color: 'var(--ds-muted)',
})

// The story under the page title: the largest text on the sheet after the title.
export const leadText = style({
  fontSize: 'clamp(19px, 2vw, 24px)',
  fontWeight: 500,
  lineHeight: 1.45,
  maxWidth: '30em',
})

export const resume = style({
  display: 'inline-block',
  marginTop: 20,
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  fontWeight: 500,
  color: 'var(--ds-on-accent)',
  background: 'var(--ds-accent)',
  textDecoration: 'none',
  padding: '10px 16px',
  selectors: {
    '&:hover': { opacity: 0.88 },
  },
})

// One row of a list: a mono label column and the content.
export const row = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2.2fr)',
  gap: '6px clamp(20px, 4vw, 56px)',
  padding: '18px 0',
  borderBottom: '1px solid var(--ds-line)',
  '@media': {
    '(max-width: 640px)': { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const rowTitle = style({
  fontWeight: 600,
  fontSize: 17,
})

export const rowDetail = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  color: 'var(--ds-muted)',
  marginTop: 4,
})

export const rowBody = style({
  display: 'grid',
  gap: 10,
  alignContent: 'start',
})

export const summary = style({
  display: 'grid',
  gap: 8,
  maxWidth: '62ch',
  fontSize: 15,
})

globalStyle(`.${summary} li::before`, {
  content: '"+"',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  color: 'var(--ds-accent)',
  marginRight: 10,
})

// The month ticks beside each job: one small square per month.
export const months = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(12, 9px)',
  alignContent: 'start',
  gap: 4,
  justifyItems: 'start',
  '@media': {
    '(max-width: 640px)': { gridColumn: '1 / -1' },
  },
})

export const month = style({
  width: 9,
  height: 9,
  background: 'var(--ds-accent)',
})

export const skillItems = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  lineHeight: 1.7,
  color: 'var(--ds-ink)',
})

export const serviceGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: '28px clamp(20px, 3vw, 44px)',
  marginTop: 20,
  '@media': {
    '(max-width: 768px)': { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
})

export const service = style({
  borderTop: '1px solid var(--ds-line)',
  paddingTop: 12,
})

export const serviceNumber = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 11,
  color: 'var(--ds-accent)',
})

export const serviceText = style({
  marginTop: 6,
  fontSize: 15,
  color: 'var(--ds-muted)',
})

export const table = style({
  width: '100%',
  marginTop: 20,
  borderCollapse: 'collapse',
  textAlign: 'left',
})

export const tableHeadCell = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--ds-muted)',
  padding: '8px 16px 8px 0',
  borderBottom: '1px solid var(--ds-ink)',
})

export const tableRow = style({
  borderBottom: '1px solid var(--ds-line)',
})

export const tableCell = style({
  padding: '12px 16px 12px 0',
  verticalAlign: 'top',
  fontSize: 15,
})

export const tableProblem = style({
  padding: '12px 16px 12px 0',
  verticalAlign: 'top',
  fontSize: 15,
  fontWeight: 600,
})

export const tableResult = style({
  fontWeight: 600,
})

export const cellLabel = style({
  display: 'none',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 11,
  color: 'var(--ds-muted)',
})
