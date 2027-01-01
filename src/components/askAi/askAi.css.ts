import { vars } from '@styles/theme.css'
import { PHONE_QUERY, REDUCED_MOTION_QUERY } from '@utils/media'
import { globalStyle, keyframes, style } from '@vanilla-extract/css'

const CONTROL_HEIGHT = 54

const spin = keyframes({ to: { transform: 'rotate(360deg)' } })
const doorSwing = keyframes({
  '0%, 15%': { transform: 'rotateY(0deg)' },
  '40%, 65%': { transform: 'rotateY(72deg)' },
  '90%, 100%': { transform: 'rotateY(0deg)' },
})

export const shell = style({
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minHeight: 0,
  width: '100%',
})

export const header = style({
  display: 'grid',
  gap: 8,
  flexShrink: 0,
})

export const headerRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 16,
})

export const heroTitle = style({
  fontSize: 30,
  fontWeight: 500,
  lineHeight: 1,
  letterSpacing: '-0.03em',
})

export const meter = style({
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
  flex: 1,
  minHeight: 0,
})

export const messages = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  minHeight: 0,
  padding: '20px 0',
  overflowY: 'auto',
  overscrollBehaviorY: 'contain',
  scrollbarWidth: 'thin',
  scrollbarColor: `${vars.color.ink} transparent`,
})

globalStyle(`${messages} > :first-child`, { marginTop: 'auto' })

export const empty = style({
  display: 'grid',
  gap: 16,
})

export const emptyBody = style({
  maxWidth: '36em',
  fontSize: 18,
  lineHeight: 1.45,
})

export const prompts = style({
  display: 'grid',
  justifyItems: 'start',
  gap: 8,
})

export const prompt = style({
  padding: '13px 16px',
  border: 0,
  background: vars.light.desk,
  color: vars.color.ink,
  fontWeight: 500,
  textAlign: 'left',
  selectors: {
    '&:hover:not(:disabled)': { background: vars.color.white, color: vars.color.ink },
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

export const copyButton = style({
  display: 'grid',
  placeItems: 'center',
  width: 28,
  height: 28,
  border: 0,
  background: 'none',
  ':hover': { background: vars.light.desk },
})

export const messageText = style({
  maxWidth: '100%',
  overflowWrap: 'anywhere',
})

export const assistantText = style({
  maxWidth: '36em',
  fontSize: 18,
  lineHeight: 1.45,
})

export const userText = style({
  maxWidth: '85%',
  padding: '12px 16px',
  background: vars.color.ink,
  color: vars.color.white,
})

export const plainMessagePreview = style({ whiteSpace: 'pre-wrap' })

export const textButton = style({
  padding: '4px 0',
  border: 0,
  background: 'none',
  fontWeight: 600,
  textDecoration: 'underline',
  textUnderlineOffset: 4,
})

export const jumpButton = style([textButton, { padding: '8px 0', textAlign: 'left' }])

export const markdownContent = style({
  display: 'grid',
  gap: 10,
})

globalStyle(`${markdownContent} > *`, { display: 'grid', gap: 10 })
globalStyle(`${markdownContent} p`, { display: 'block' })
globalStyle(`${markdownContent} :is(h1, h2, h3, h4)`, {
  fontFamily: vars.font.body,
  fontSize: 18,
  fontWeight: 500,
  letterSpacing: '-0.02em',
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
  background: vars.color.ink,
  color: vars.color.white,
})
globalStyle(`${markdownContent} blockquote`, {
  paddingLeft: 14,
  borderLeft: `4px solid ${vars.color.ink}`,
})
globalStyle(`${markdownContent} table`, {
  display: 'block',
  overflowX: 'auto',
  borderCollapse: 'collapse',
})
globalStyle(`${markdownContent} :is(th, td)`, {
  padding: '6px 10px',
  border: `1px solid ${vars.color.ink}`,
  textAlign: 'left',
})

export const sourceList = style({
  display: 'grid',
  gap: 4,
  marginTop: 4,
  fontSize: 15,
})

export const sourceLink = style({
  color: vars.color.ink,
  textDecoration: 'underline',
  textUnderlineOffset: 4,
})

export const typing = style({
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  padding: '8px 0',
})

export const typingDoor = style({
  position: 'relative',
  flex: 'none',
  width: 12,
  height: 18,
  background: vars.light.desk,
  boxShadow: `0 0 0 2px ${vars.color.ink}`,
  perspective: 80,
})

export const typingLeaf = style({
  position: 'absolute',
  inset: 0,
  background: vars.room.desk,
  transformOrigin: '0 50%',
  animation: `${doorSwing} 1.5s ${vars.ease.swing} infinite`,
  selectors: {
    [`${typingDoor}:nth-child(2) &`]: { animationDelay: '0.18s' },
    [`${typingDoor}:nth-child(3) &`]: { animationDelay: '0.36s' },
  },
  '@media': {
    [REDUCED_MOTION_QUERY]: { animation: 'none', transform: 'rotateY(72deg)' },
  },
})

export const composer = style({
  display: 'flex',
  alignItems: 'flex-end',
  gap: 6,
  flexShrink: 0,
})

export const composerInputShell = style({ position: 'relative', flex: 1, minWidth: 0 })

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
  padding: '14px 16px',
  border: 0,
  borderRadius: 0,
  background: vars.color.white,
  color: vars.color.ink,
  lineHeight: '26px',
  resize: 'none',
  '::placeholder': { color: 'inherit', opacity: 0.7 },
  ':disabled': { opacity: 0.6 },
  '@media': {
    [PHONE_QUERY]: { fontSize: 16 },
  },
})

export const sendButton = style({
  display: 'inline-grid',
  placeItems: 'center',
  height: CONTROL_HEIGHT,
  padding: '0 20px',
  border: 0,
  background: vars.color.ink,
  color: vars.color.white,
  fontWeight: 600,
  whiteSpace: 'nowrap',
  selectors: {
    '&:hover:not(:disabled)': { background: vars.color.ink, color: vars.color.white },
    '&:disabled': { opacity: 0.4, cursor: 'default' },
  },
})

// Takes no room until there is a status to read, and stays mounted so it is still announced.
export const status = style({
  fontSize: 15,
  flexShrink: 0,
  selectors: {
    '&:not(:empty)': { paddingTop: 8 },
  },
})

export const incomplete = style({ fontSize: 15 })

export const retryNotice = style({
  display: 'grid',
  justifyItems: 'start',
  gap: 6,
  padding: 14,
  background: vars.light.desk,
})
