import { heading, scaled } from '@styles/heading'
import { inFabric, vars } from '@styles/theme.css'
import { PHONE_QUERY } from '@utils/media'
import { globalStyle, keyframes, style } from '@vanilla-extract/css'

const LINE = `2px solid ${vars.color.line}`
const PADDING = 20
const CONTROL_HEIGHT = 50

const pulse = keyframes({
  '0%, 80%, 100%': { opacity: 0.35, transform: 'none' },
  '40%': { opacity: 1, transform: 'translateY(-3px)' },
})
const spin = keyframes({ to: { transform: 'rotate(360deg)' } })

// The three loading dots become a line that runs across and leaves the answer behind it.
const HANDOFF_MS = 750
const DOTS_WIDTH = 39
const run = {
  '60%': { width: '35%' },
  to: { left: '100%', width: 0, height: 3, opacity: 1 },
}
// On Paper the dots flow together like ink. The gaps close, and the ends stay where they are.
const inkLine = keyframes({
  from: {
    left: 0,
    width: 9,
    height: 9,
    opacity: 1,
    boxShadow: `15px 0 ${vars.color.hot}, 30px 0 ${vars.color.hot}`,
  },
  '30%': {
    left: 0,
    width: DOTS_WIDTH,
    height: 5,
    boxShadow: `0 0 ${vars.color.hot}, 0 0 ${vars.color.hot}`,
  },
  ...run,
})
// On Fabric they flatten into three stitches of a thread that is pulled through.
const threadLine = keyframes({
  from: { left: 0, width: DOTS_WIDTH, height: 9, opacity: 1 },
  '30%': { left: 0, width: DOTS_WIDTH, height: 3 },
  ...run,
})
const uncover = keyframes({
  'from, 30%': { clipPath: 'inset(0 100% 0 0)' },
  to: { clipPath: 'inset(0)' },
})
const caretWait = keyframes({ 'from, to': { visibility: 'hidden' } })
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
  ...heading,
  gridArea: 'title',
  fontFamily: vars.font.display,
  fontSize: scaled('28px'),
})

export const meter = style({
  gridArea: 'meter',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 6,
  fontSize: 15,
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
  scrollbarColor: `${vars.color.line} transparent`,
})

export const promptsLabel = style({ fontWeight: 800 })

export const prompts = style({
  display: 'grid',
  justifyItems: 'start',
  gap: 8,
  marginTop: 12,
})

export const prompt = style({
  padding: '11px 14px',
  border: 0,
  background: vars.color.soft,
  color: vars.color.text,
  textAlign: 'left',
  selectors: {
    '&:hover:not(:disabled)': { background: vars.color.hot, color: vars.color.onHot },
    '&:disabled': { opacity: 0.5, cursor: 'default' },
  },
})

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
  fontSize: 15,
})

export const messageName = style({ fontWeight: 800 })

export const copyButton = style({
  display: 'grid',
  placeItems: 'center',
  width: 28,
  height: 28,
  border: 0,
  background: 'none',
  ':hover': { background: vars.color.soft },
})

export const messageText = style({
  maxWidth: '100%',
  overflowWrap: 'anywhere',
})

export const userText = style({
  maxWidth: '88%',
  padding: '12px 16px',
  background: vars.color.ink,
  color: vars.color.onInk,
})

export const streamingText = style({
  position: 'relative',
  // Without motion it is never seen.
  '::before': {
    content: '',
    position: 'absolute',
    // The middle of the first line of text, where the dots were.
    top: '0.75em',
    translate: '0 -50%',
    borderRadius: 9,
    background: vars.color.hot,
    opacity: 0,
    animation: `${inkLine} ${HANDOFF_MS}ms ease-in-out`,
  },
  selectors: {
    [`${inFabric}::before`]: {
      borderRadius: 0,
      background: `radial-gradient(circle closest-side, ${vars.color.hot} 96%, transparent) 0 50% / 15px 9px repeat-x`,
      animationName: threadLine,
    },
  },
  '::after': {
    content: '',
    display: 'inline-block',
    width: '0.5ch',
    height: '1em',
    marginLeft: 2,
    background: 'currentColor',
    verticalAlign: 'text-bottom',
    animation: `${caretBlink} 1s steps(2, start) infinite, ${caretWait} ${HANDOFF_MS}ms`,
  },
})

globalStyle(`${streamingText} > *`, { animation: `${uncover} ${HANDOFF_MS}ms ease-in-out` })

export const plainMessagePreview = style({ whiteSpace: 'pre-wrap' })

export const textButton = style({
  padding: '4px 0',
  border: 0,
  background: 'none',
  fontWeight: 800,
  textDecoration: 'underline',
  textUnderlineOffset: 4,
})

export const jumpButton = style([textButton, { padding: `8px ${PADDING}px`, textAlign: 'left' }])

export const markdownContent = style({
  display: 'grid',
  gap: 10,
})

globalStyle(`${markdownContent} > *`, { display: 'grid', gap: 10 })
globalStyle(`${markdownContent} p`, { display: 'block' })
globalStyle(`${markdownContent} :is(h1, h2, h3, h4)`, {
  fontFamily: vars.font.body,
  fontSize: 18,
  fontWeight: 800,
  letterSpacing: 0,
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
  fontFamily: vars.font.code,
  fontSize: '0.92em',
})
globalStyle(`${markdownContent} pre`, {
  padding: 14,
  overflowX: 'auto',
  background: vars.color.rig,
  color: vars.color.onRig,
})
globalStyle(`${markdownContent} blockquote`, {
  paddingLeft: 14,
  borderLeft: `4px solid ${vars.color.hot}`,
})
globalStyle(`${markdownContent} table`, {
  display: 'block',
  overflowX: 'auto',
  borderCollapse: 'collapse',
})
globalStyle(`${markdownContent} :is(th, td)`, {
  padding: '6px 10px',
  border: `1px solid ${vars.color.line}`,
  textAlign: 'left',
})

export const sourceSummary = style({
  fontSize: 15,
  fontWeight: 800,
  cursor: 'pointer',
})

export const sourceList = style({
  marginTop: 4,
  fontSize: 15,
})

export const typing = style({
  display: 'flex',
  gap: 6,
  padding: '8px 0',
})

export const typingDot = style({
  width: 9,
  height: 9,
  borderRadius: '50%',
  background: vars.color.hot,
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
  borderTop: LINE,
})

export const composerInputShell = style({ position: 'relative' })

export const characterCount = style({
  position: 'absolute',
  right: 10,
  bottom: 2,
  fontSize: 13,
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
  lineHeight: '24px',
  resize: 'none',
  '::placeholder': { color: 'inherit', opacity: 0.75 },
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
  background: vars.color.ink,
  color: vars.color.onInk,
  selectors: {
    '&:hover:not(:disabled)': { background: vars.color.hot, color: vars.color.onHot },
    '&:disabled': { opacity: 0.5, cursor: 'default' },
  },
})

// Takes no room until there is a status to read, and stays mounted so it is still announced.
export const status = style({
  fontSize: 15,
  selectors: {
    '&:not(:empty)': { padding: `8px ${PADDING}px 12px`, borderTop: LINE },
  },
})

export const incomplete = style({ fontSize: 15 })

export const retryNotice = style({
  display: 'grid',
  justifyItems: 'start',
  gap: 6,
  padding: 14,
  background: vars.color.soft,
})
