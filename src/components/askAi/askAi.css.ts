import { PHONE_QUERY } from '@utils/media'
import { globalStyle, keyframes, style } from '@vanilla-extract/css'

const LINE = '1px solid var(--ds-line)'
const PADDING = 20
const CONTROL_HEIGHT = 50

const pulse = keyframes({
  '0%, 80%, 100%': { opacity: 0.35, transform: 'none' },
  '40%': { opacity: 1, transform: 'translateY(-3px)' },
})
const spin = keyframes({ to: { transform: 'rotate(360deg)' } })
const caretBlink = keyframes({ to: { opacity: 0 } })

export const shell = style({
  display: 'grid',
  gridTemplateRows: 'auto minmax(0, 1fr)',
  width: '100%',
  height: '100%',
})

export const hero = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  gridTemplateAreas: '"title close" "meter meter"',
  alignItems: 'center',
  gap: '8px 16px',
  padding: `${PADDING}px ${PADDING}px 14px`,
  borderBottom: LINE,
})

export const heroTitle = style({
  gridArea: 'title',
  fontSize: 20,
  fontWeight: 600,
})

export const meter = style({
  gridArea: 'meter',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 6,
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  color: 'var(--ds-muted)',
})

export const meterSpinner = style({
  display: 'block',
  animation: `${spin} 0.9s linear infinite`,
})

export const chatPanel = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
})

export const messages = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
  minHeight: 0,
  padding: PADDING,
  overflowY: 'auto',
  overscrollBehaviorY: 'contain',
  scrollbarWidth: 'thin',
  scrollbarColor: 'var(--ds-line) transparent',
})

export const promptsLabel = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'var(--ds-muted)',
})

export const prompts = style({
  display: 'grid',
  justifyItems: 'start',
  gap: 8,
  marginTop: 12,
})

export const prompt = style({
  padding: '10px 14px',
  border: '1px solid var(--ds-line)',
  background: 'none',
  color: 'var(--ds-ink)',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 13,
  textAlign: 'left',
  selectors: {
    '&:hover:not(:disabled)': { borderColor: 'var(--ds-accent)', color: 'var(--ds-accent)' },
    '&:disabled': { opacity: 0.5, cursor: 'default' },
  },
})

// Messages read as annotations on the sheet: a mono name, then the note itself.
export const message = style({
  display: 'grid',
  justifyItems: 'start',
  gap: 6,
})

export const userMessage = style({ justifyItems: 'end' })

export const messageMeta = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 11,
  color: 'var(--ds-muted)',
})

export const messageName = style({
  fontWeight: 600,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
})

export const copyButton = style({
  display: 'grid',
  placeItems: 'center',
  width: 28,
  height: 28,
  border: 0,
  background: 'none',
  color: 'var(--ds-muted)',
  selectors: {
    '&:hover': { color: 'var(--ds-accent)' },
  },
})

export const messageText = style({
  maxWidth: '100%',
  overflowWrap: 'anywhere',
  fontSize: 15,
})

export const userText = style({
  maxWidth: '88%',
  padding: '10px 14px',
  background: 'var(--ds-accent)',
  color: 'var(--ds-on-accent)',
})

export const streamingText = style({
  '::after': {
    content: '',
    display: 'inline-block',
    width: '0.5ch',
    height: '1em',
    marginLeft: 2,
    background: 'currentColor',
    verticalAlign: 'text-bottom',
    animation: `${caretBlink} 1s steps(2, start) infinite`,
  },
})

export const plainMessagePreview = style({ whiteSpace: 'pre-wrap' })

export const textButton = style({
  padding: '4px 0',
  border: 0,
  background: 'none',
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  fontWeight: 500,
  color: 'var(--ds-accent)',
  textDecoration: 'underline',
  textUnderlineOffset: 4,
  cursor: 'pointer',
})

export const jumpButton = style([textButton, { padding: `8px ${PADDING}px`, textAlign: 'left' }])

export const markdownContent = style({
  display: 'grid',
  gap: 10,
})

globalStyle(`${markdownContent} > *`, { display: 'grid', gap: 10 })
globalStyle(`${markdownContent} p`, { display: 'block' })
globalStyle(`${markdownContent} :is(h1, h2, h3, h4)`, {
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.3,
})
globalStyle(`${markdownContent} :is(ul, ol)`, {
  display: 'grid',
  gap: 4,
  paddingLeft: 22,
  listStyle: 'disc',
})
globalStyle(`${markdownContent} ol`, { listStyle: 'decimal' })
globalStyle(`${markdownContent} code`, {
  fontFamily: 'var(--ds-font-mono)',
  fontSize: '0.92em',
})
globalStyle(`${markdownContent} pre`, {
  padding: 14,
  overflowX: 'auto',
  background: 'var(--ds-ink)',
  color: 'var(--ds-paper)',
})
globalStyle(`${markdownContent} blockquote`, {
  paddingLeft: 14,
  borderLeft: '2px solid var(--ds-accent)',
})
globalStyle(`${markdownContent} table`, {
  display: 'block',
  overflowX: 'auto',
  borderCollapse: 'collapse',
})
globalStyle(`${markdownContent} :is(th, td)`, {
  padding: '6px 10px',
  border: LINE,
  textAlign: 'left',
})

export const sourceSummary = style({
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
  fontWeight: 500,
  cursor: 'pointer',
})

export const sourceList = style({
  marginTop: 4,
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 12,
})

export const typing = style({
  display: 'flex',
  gap: 6,
  padding: '8px 0',
})

export const typingDot = style({
  width: 8,
  height: 8,
  background: 'var(--ds-accent)',
  animation: `${pulse} 1.15s ease-in-out infinite`,
  selectors: {
    '&:nth-child(2)': { animationDelay: '0.15s' },
    '&:nth-child(3)': { animationDelay: '0.3s' },
  },
})

export const composer = style({
  display: 'grid',
  gridTemplateColumns: `minmax(0, 1fr) ${CONTROL_HEIGHT}px`,
  alignItems: 'end',
  borderTop: '1px solid var(--ds-ink)',
})

export const composerInputShell = style({ position: 'relative' })

export const characterCount = style({
  position: 'absolute',
  right: 10,
  bottom: 2,
  fontFamily: 'var(--ds-font-mono)',
  fontSize: 11,
  color: 'var(--ds-muted)',
  pointerEvents: 'none',
})

export const input = style({
  display: 'block',
  width: '100%',
  height: CONTROL_HEIGHT,
  padding: `13px ${PADDING}px`,
  border: 0,
  borderRadius: 0,
  background: 'none',
  color: 'var(--ds-ink)',
  lineHeight: '24px',
  resize: 'none',
  '::placeholder': { color: 'var(--ds-muted)' },
  ':disabled': { opacity: 0.6 },
  // Drawn inside the field, which touches both edges of the window.
  ':focus-visible': { outlineOffset: -3 },
  '@media': {
    [PHONE_QUERY]: { fontSize: 16 },
  },
})

export const sendButton = style({
  display: 'grid',
  placeItems: 'center',
  width: CONTROL_HEIGHT,
  height: CONTROL_HEIGHT,
  border: 0,
  background: 'var(--ds-accent)',
  color: 'var(--ds-on-accent)',
  selectors: {
    '&:hover:not(:disabled)': { opacity: 0.88 },
    '&:disabled': { opacity: 0.5, cursor: 'default' },
  },
})

// Takes no room until there is a status to read, and stays mounted so it is still announced.
export const status = style({
  fontSize: 14,
  selectors: {
    '&:not(:empty)': {
      padding: `8px ${PADDING}px 12px`,
      borderTop: LINE,
      fontFamily: 'var(--ds-font-mono)',
    },
  },
})

export const incomplete = style({ fontSize: 14 })

export const retryNotice = style({
  display: 'grid',
  justifyItems: 'start',
  gap: 6,
  padding: 14,
  border: LINE,
  background: 'none',
})
