import { globalStyle, style } from '@vanilla-extract/css'

// The home sheet: the title of the drawing, then the way in.
export const section = style({
  padding: 'clamp(24px, 4vw, 56px) clamp(16px, 4vw, 48px) 96px',
  maxWidth: 1080,
})

globalStyle(`.${section} h1`, {
  fontSize: 'clamp(34px, 5vw, 62px)',
  marginBottom: 24,
})

export const lead = style({
  fontSize: 'clamp(19px, 2vw, 24px)',
  fontWeight: 500,
  lineHeight: 1.45,
  maxWidth: 620,
})

export const availability = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 8,
  marginTop: 24,
})

export const availabilityLabel = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--ds-muted)',
  marginRight: 4,
})

export const chip = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  border: '1px solid var(--ds-line)',
  padding: '3px 10px',
})

// The three doors, drawn as rows of the sheet index.
export const jumps = style({
  marginTop: 56,
  borderTop: '1px solid var(--ds-line)',
})

export const jump = style({
  display: 'flex',
  alignItems: 'baseline',
  gap: 16,
  padding: '18px 4px',
  borderBottom: '1px solid var(--ds-line)',
  textDecoration: 'none',
  selectors: {
    '&:hover': {
      background: 'color-mix(in srgb, var(--ds-accent) 6%, transparent)',
    },
  },
})

export const jumpNumber = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  fontWeight: 500,
  color: 'var(--ds-accent)',
})

export const jumpLabel = style({
  fontSize: 'clamp(20px, 2.4vw, 28px)',
  fontWeight: 600,
  letterSpacing: '-0.01em',
})

export const jumpArrow = style({
  marginLeft: 'auto',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 14,
  color: 'var(--ds-accent)',
})

export const services = style({ marginTop: 64 })

export const servicesTitle = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--ds-muted)',
  marginBottom: 20,
})

export const servicesGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: 28,
  '@media': {
    '(max-width: 768px)': { gridTemplateColumns: '1fr' },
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

export const serviceTitle = style({
  fontSize: 18,
  fontWeight: 600,
  margin: '6px 0',
})

export const serviceBody = style({
  fontSize: 15,
  color: 'var(--ds-muted)',
})

export const email = style({
  display: 'inline-block',
  marginTop: 56,
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 14,
  fontWeight: 500,
  color: 'var(--ds-accent)',
  textDecoration: 'none',
  border: '1px solid var(--ds-line)',
  padding: '10px 16px',
  selectors: {
    '&:hover': {
      background: 'color-mix(in srgb, var(--ds-accent) 8%, transparent)',
    },
  },
})
