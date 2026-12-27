import { globalStyle, keyframes, style } from '@vanilla-extract/css'

// The window a project or a post opens in, drawn like a spec sheet lifted off the pile.
const dropIn = keyframes({
  from: { opacity: 0, transform: 'translateY(8px)' },
})

export const dialog = style({
  margin: 'auto',
  maxWidth: 720,
  width: 'calc(100% - 32px)',
  maxHeight: 'calc(100dvh - 64px)',
  padding: 0,
  border: '1px solid var(--ds-line)',
  background: 'var(--ds-paper)',
  color: 'var(--ds-ink)',
  overflowY: 'auto',
  animation: `${dropIn} 180ms ease-out`,
  selectors: {
    '&[data-closing]': {
      opacity: 0,
      transition: 'opacity 150ms ease-in',
    },
    '&::backdrop': {
      background: 'color-mix(in srgb, var(--ds-ink) 45%, transparent)',
    },
  },
})

export const panel = style({
  padding: 'clamp(20px, 4vw, 36px)',
})

export const top = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: 16,
  marginBottom: 20,
  paddingBottom: 16,
  borderBottom: '1px solid var(--ds-line)',
})

export const title = style({
  fontSize: 'clamp(22px, 3vw, 30px)',
  fontWeight: 600,
  lineHeight: 1.2,
})

export const close = style({
  marginLeft: 'auto',
  flexShrink: 0,
  display: 'grid',
  placeItems: 'center',
  width: 36,
  height: 36,
  border: '1px solid var(--ds-line)',
  background: 'none',
  color: 'var(--ds-ink)',
  selectors: {
    '&:hover': { borderColor: 'var(--ds-accent)', color: 'var(--ds-accent)' },
  },
})

// Everything about an entry except its title.
export const excerpt = style({
  fontSize: 18,
  fontWeight: 500,
  lineHeight: 1.5,
  marginBottom: 16,
})

export const description = style({
  marginBottom: 16,
  color: 'var(--ds-ink)',
})

export const highlights = style({
  display: 'grid',
  gap: 0,
  marginBottom: 16,
})

export const highlight = style({
  display: 'flex',
  gap: 12,
  padding: '10px 0',
  borderTop: '1px solid var(--ds-line)',
  fontSize: 15,
  selectors: {
    '&::before': {
      content: '"+"',
      fontFamily: 'var(--ds-font-mono)',
      fontSize: 12,
      color: 'var(--ds-accent)',
      flexShrink: 0,
    },
  },
})

export const tags = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  color: 'var(--ds-muted)',
  marginBottom: 20,
})

export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '10px 16px',
  paddingTop: 16,
  borderTop: '1px solid var(--ds-line)',
})

// The links and buttons inside an entry share one drawn look.
globalStyle(`.${actions} a, .${actions} button`, {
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

globalStyle(`.${actions} a:hover, .${actions} button:hover`, {
  borderColor: 'var(--ds-accent)',
})

globalStyle(`.${actions} p`, {
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  color: 'var(--ds-muted)',
})

// The page a shared project link opens: the same details, on the sheet itself.
export const entryPage = style({
  maxWidth: 760,
})
