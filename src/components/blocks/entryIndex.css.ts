import { style } from '@vanilla-extract/css'

// The catalogue: search, kind chips, then a numbered list of every project.
export const index = style({
  maxWidth: 880,
})

export const filter = style({
  display: 'grid',
  gap: 14,
  marginBottom: 32,
})

export const searchLabel = style({
  display: 'grid',
  gap: 6,
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--ds-muted)',
})

export const searchInput = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 14,
  fontWeight: 400,
  letterSpacing: 0,
  textTransform: 'none',
  color: 'var(--ds-ink)',
  background: 'transparent',
  border: '1px solid var(--ds-line)',
  padding: '10px 12px',
  width: '100%',
  maxWidth: 420,
  selectors: {
    '&:focus-visible': {
      outline: '2px solid var(--ds-accent)',
      outlineOffset: 2,
    },
  },
})

export const kinds = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
})

export const kind = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  fontWeight: 500,
  color: 'var(--ds-muted)',
  background: 'none',
  border: '1px solid var(--ds-line)',
  padding: '5px 12px',
  cursor: 'pointer',
  selectors: {
    '&:hover': { color: 'var(--ds-ink)', borderColor: 'var(--ds-ink)' },
    '&[aria-pressed="true"]': {
      color: 'var(--ds-on-accent)',
      background: 'var(--ds-accent)',
      borderColor: 'var(--ds-accent)',
    },
  },
})

export const empty = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  color: 'var(--ds-muted)',
  border: '1px dashed var(--ds-line)',
  padding: '20px',
  textAlign: 'center',
})

export const groupTitle = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--ds-muted)',
  margin: '36px 0 0',
  paddingBottom: 8,
})

export const list = style({
  borderTop: '1px solid var(--ds-line)',
})

export const row = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: 16,
  padding: '14px 4px',
  borderBottom: '1px solid var(--ds-line)',
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      background: 'color-mix(in srgb, var(--ds-accent) 6%, transparent)',
    },
  },
})

export const rowNumber = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 11,
  fontWeight: 500,
  color: 'var(--ds-muted)',
  flexShrink: 0,
  width: 22,
})

export const rowMain = style({
  display: 'grid',
  gap: 2,
})

export const rowTitle = style({
  fontSize: 17,
  fontWeight: 600,
  lineHeight: 1.3,
})

export const rowText = style({
  fontSize: 14,
  color: 'var(--ds-muted)',
  lineHeight: 1.4,
})

export const rowNote = style({
  marginLeft: 'auto',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 11,
  color: 'var(--ds-muted)',
  textAlign: 'right',
  flexShrink: 0,
  '@media': {
    '(max-width: 640px)': { display: 'none' },
  },
})

export const rowArrow = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  color: 'var(--ds-accent)',
  flexShrink: 0,
})
