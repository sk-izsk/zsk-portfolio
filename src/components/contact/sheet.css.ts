import { globalStyle, style } from '@vanilla-extract/css'

// The contact sheet: the email as the big drawn line, the form as a requisition slip.
export const mail = style({
  display: 'block',
  fontSize: 'clamp(24px, 4vw, 44px)',
  fontWeight: 600,
  letterSpacing: '-0.02em',
  overflowWrap: 'anywhere',
  color: 'var(--ds-ink)',
  textDecoration: 'none',
  selectors: {
    '&:hover': { color: 'var(--ds-accent)' },
  },
})

export const links = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '10px 20px',
  marginTop: 20,
})

globalStyle(`.${links} a, .${links} button`, {
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  fontWeight: 500,
  color: 'var(--ds-accent)',
  textDecoration: 'none',
  border: '1px solid var(--ds-line)',
  padding: '8px 14px',
  background: 'none',
  cursor: 'pointer',
})

globalStyle(`.${links} a:hover, .${links} button:hover`, {
  borderColor: 'var(--ds-accent)',
})

// The slip: one bordered block with a mono header strip.
export const slip = style({
  marginTop: 'clamp(40px, 5vw, 64px)',
  border: '1px solid var(--ds-line)',
  maxWidth: 640,
})

export const slipHead = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--ds-muted)',
  padding: '10px 16px',
  borderBottom: '1px solid var(--ds-line)',
})

export const slipBody = style({
  padding: '20px 16px',
})

export const formIntro = style({
  fontSize: 15,
  color: 'var(--ds-muted)',
  maxWidth: '56ch',
  marginBottom: 20,
})

export const form = style({
  display: 'grid',
  gap: 16,
})

export const label = style({
  display: 'grid',
  gap: 6,
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--ds-muted)',
})

export const input = style({
  fontFamily: 'var(--ds-font-body)',
  fontSize: 16,
  fontWeight: 400,
  letterSpacing: 0,
  textTransform: 'none',
  color: 'var(--ds-ink)',
  background: 'transparent',
  border: '1px solid var(--ds-line)',
  padding: '10px 12px',
  width: '100%',
  resize: 'vertical',
  selectors: {
    '&:focus-visible': {
      outline: '2px solid var(--ds-accent)',
      outlineOffset: 2,
    },
    '&[aria-invalid="true"]': {
      borderColor: '#b3261e',
    },
  },
})

export const error = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  color: '#b3261e',
  marginTop: 6,
})

export const send = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  fontWeight: 500,
  color: 'var(--ds-on-accent)',
  background: 'var(--ds-accent)',
  border: '1px solid var(--ds-accent)',
  padding: '10px 18px',
  cursor: 'pointer',
  selectors: {
    '&:hover:not(:disabled)': { opacity: 0.88 },
    '&:disabled': { opacity: 0.5, cursor: 'default' },
  },
})

export const status = style({
  fontSize: 15,
  marginTop: 4,
})

// The 404 sheet: a big drawn stamp.
export const notFound = style({
  marginTop: 32,
})

export const notFoundStamp = style({
  display: 'inline-block',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 'clamp(18px, 3vw, 28px)',
  fontWeight: 600,
  letterSpacing: '0.08em',
  color: 'var(--ds-accent)',
  border: '2px solid var(--ds-accent)',
  padding: '12px 20px',
  transform: 'rotate(-2deg)',
  marginBottom: 24,
})

export const notFoundLinks = style({
  display: 'flex',
  gap: 20,
  marginTop: 24,
})

globalStyle(`.${notFoundLinks} a`, {
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  fontWeight: 500,
  color: 'var(--ds-accent)',
  textDecoration: 'none',
  border: '1px solid var(--ds-line)',
  padding: '8px 14px',
})

globalStyle(`.${notFoundLinks} a:hover`, {
  borderColor: 'var(--ds-accent)',
})
