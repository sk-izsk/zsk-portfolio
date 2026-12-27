import { style } from '@vanilla-extract/css'

// The sheet rail: a fixed column on the left on wide screens, a top bar on phones.
export const rail = style({
  position: 'fixed',
  insetBlock: 0,
  insetInlineStart: 0,
  width: 232,
  display: 'flex',
  flexDirection: 'column',
  gap: 32,
  padding: '32px 24px',
  borderRight: '1px solid var(--ds-line)',
  background: 'var(--ds-paper)',
  zIndex: 10,
  '@media': {
    '(max-width: 900px)': {
      position: 'sticky',
      insetBlockStart: 0,
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '8px 20px',
      padding: '12px 16px',
      borderRight: 'none',
      borderBottom: '1px solid var(--ds-line)',
    },
  },
})

export const name = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 14,
  fontWeight: 600,
  letterSpacing: '0.02em',
  textDecoration: 'none',
  color: 'var(--ds-ink)',
  '@media': {
    '(max-width: 900px)': { marginRight: 'auto' },
  },
})

export const nameMark = style({
  color: 'var(--ds-accent)',
})

export const nav = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
  '@media': {
    '(max-width: 900px)': {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: '4px 14px',
    },
  },
})

export const navLink = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: 10,
  padding: '6px 8px',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  fontWeight: 500,
  textDecoration: 'none',
  color: 'var(--ds-muted)',
  border: '1px solid transparent',
  selectors: {
    '&:hover': {
      color: 'var(--ds-ink)',
    },
  },
})

export const navNumber = style({
  fontSize: 11,
  color: 'var(--ds-accent)',
  '@media': {
    '(max-width: 900px)': { display: 'none' },
  },
})

export const navCurrent = style({
  color: 'var(--ds-ink)',
  borderColor: 'var(--ds-line)',
  background: 'color-mix(in srgb, var(--ds-accent) 7%, transparent)',
})

export const railFoot = style({
  marginTop: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  color: 'var(--ds-muted)',
  '@media': {
    '(max-width: 900px)': {
      marginTop: 0,
      flexDirection: 'row',
      alignItems: 'center',
    },
  },
})

export const languageLink = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  fontWeight: 600,
  color: 'var(--ds-ink)',
  textDecoration: 'none',
  border: '1px solid var(--ds-line)',
  padding: '2px 8px',
  letterSpacing: '0.04em',
})

export const content = style({
  marginInlineStart: 232,
  '@media': {
    '(max-width: 900px)': { marginInlineStart: 0 },
  },
})

// The title block: the footer drawn like the corner of an engineering sheet.
export const titleBlock = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  borderTop: '1px solid var(--ds-line)',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  '@media': {
    '(max-width: 640px)': { gridTemplateColumns: '1fr' },
  },
})

export const titleCell = style({
  padding: '14px 20px',
  borderRight: '1px solid var(--ds-line)',
  display: 'flex',
  flexDirection: 'column',
  gap: 4,
  '@media': {
    '(max-width: 640px)': { borderRight: 'none', borderBottom: '1px solid var(--ds-line)' },
  },
})

export const titleCellLabel = style({
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--ds-muted)',
})

export const titleCellValue = style({
  fontSize: 13,
  fontWeight: 500,
  color: 'var(--ds-ink)',
})

export const titleCellLinks = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '4px 14px',
})

export const titleLink = style({
  color: 'var(--ds-accent)',
  textDecoration: 'none',
  fontSize: 13,
  fontWeight: 500,
  selectors: { '&:hover': { textDecoration: 'underline' } },
})

// The visible page heading: a mono sheet number beside the title.
export const screenTitle = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: 16,
  fontSize: 'clamp(30px, 4vw, 44px)',
  fontWeight: 600,
  maxWidth: 880,
})

export const screenTitleNumber = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 14,
  fontWeight: 500,
  color: 'var(--ds-accent)',
  border: '1px solid var(--ds-line)',
  padding: '2px 8px',
  flexShrink: 0,
})
