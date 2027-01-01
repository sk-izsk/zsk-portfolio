import { vars } from '@styles/theme.css'
import { globalStyle, keyframes, style } from '@vanilla-extract/css'

const spin = keyframes({
  to: { transform: 'rotate(360deg)' },
})

const pulse = keyframes({
  '0%, 80%, 100%': { opacity: 0.3, transform: 'scale(0.8)' },
  '40%': { opacity: 1, transform: 'scale(1)' },
})

export const shell = style({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  minHeight: 0,
})

export const hero = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  alignItems: 'center',
  gap: '6px 12px',
  padding: '16px 18px',
  borderBottom: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.recessed,
  flexShrink: 0,
})

export const heroTitle = style({
  fontFamily: vars.font.display,
  fontSize: '18px',
  fontWeight: 700,
  letterSpacing: '-0.02em',
  lineHeight: 1.15,
  color: vars.color.ink,
})

export const meter = style({
  gridColumn: '1 / -1',
  display: 'inline-flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '6px',
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  color: vars.color.inkMuted,
})

export const meterSpinner = style({
  animation: `${spin} 1s linear infinite`,
  display: 'inline-block',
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
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  padding: '16px 18px',
  scrollbarWidth: 'thin',
  scrollbarColor: `${vars.color.border} transparent`,
})

export const promptsLabel = style({
  marginBottom: '10px',
  fontSize: '13.5px',
  lineHeight: 1.5,
  color: vars.color.inkSecondary,
})

export const prompts = style({
  display: 'grid',
  gap: '8px',
})

export const prompt = style({
  width: '100%',
  padding: '10px 12px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.ground,
  color: vars.color.ink,
  fontSize: '13.5px',
  fontWeight: 500,
  lineHeight: 1.4,
  textAlign: 'left',
  transition: `border-color ${vars.motion.fast} ${vars.motion.ease}, background-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover:not(:disabled)': {
      borderColor: vars.color.accent,
      backgroundColor: vars.color.accentSoft,
      color: vars.color.accentSoftInk,
    },
    '&:disabled': {
      opacity: 0.45,
      cursor: 'not-allowed',
    },
  },
})

export const message = style({
  display: 'grid',
  gap: '6px',
  padding: '12px 14px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.ground,
})

export const userMessage = style({
  backgroundColor: vars.color.recessed,
  borderColor: vars.color.border,
})

export const messageMeta = style({
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  fontFamily: vars.font.mono,
  fontSize: '11px',
  color: vars.color.inkMuted,
})

export const messageName = style({
  fontFamily: vars.font.mono,
  fontSize: '11px',
  fontWeight: 600,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: vars.color.accent,
})

export const copyButton = style({
  marginLeft: 'auto',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '3px 6px',
  border: 0,
  borderRadius: vars.radius.xs,
  backgroundColor: 'transparent',
  color: vars.color.inkMuted,
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.recessed,
      color: vars.color.ink,
    },
  },
})

export const messageText = style({
  fontSize: '14px',
  lineHeight: 1.55,
  color: vars.color.ink,
  overflowWrap: 'anywhere',
})

export const userText = style({
  color: vars.color.ink,
  fontWeight: 500,
})

export const streamingText = style({
  minHeight: '1.5em',
})

export const plainMessagePreview = style({
  whiteSpace: 'pre-wrap',
})

export const markdownContent = style({
  display: 'grid',
  gap: '8px',
})

globalStyle(`${markdownContent} p`, {
  margin: 0,
})

globalStyle(`${markdownContent} ul, ${markdownContent} ol`, {
  display: 'grid',
  gap: '4px',
  paddingLeft: '18px',
  listStyleType: 'disc',
})

globalStyle(`${markdownContent} ol`, {
  listStyleType: 'decimal',
})

globalStyle(`${markdownContent} code`, {
  padding: '1px 4px',
  borderRadius: vars.radius.xs,
  backgroundColor: vars.color.recessed,
  fontFamily: vars.font.mono,
  fontSize: '12.5px',
})

globalStyle(`${markdownContent} pre`, {
  padding: '10px',
  overflowX: 'auto',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.recessed,
})

globalStyle(`${markdownContent} a`, {
  color: vars.color.accent,
})

export const incomplete = style({
  fontFamily: vars.font.mono,
  fontSize: '11px',
  color: vars.color.accent,
})

export const textButton = style({
  width: 'fit-content',
  padding: '4px 10px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.xs,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  fontWeight: 500,
  selectors: {
    '&:hover:not(:disabled)': {
      borderColor: vars.color.accent,
      color: vars.color.accent,
    },
    '&:disabled': {
      opacity: 0.45,
      cursor: 'not-allowed',
    },
  },
})

export const sourceSummary = style({
  cursor: 'pointer',
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  fontWeight: 500,
  color: vars.color.inkMuted,
  selectors: {
    '&:hover': {
      color: vars.color.ink,
    },
  },
})

export const sourceList = style({
  marginTop: '6px',
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  lineHeight: 1.45,
  color: vars.color.inkSecondary,
})

export const typing = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  paddingBlock: '4px',
})

export const typingDot = style({
  width: '7px',
  height: '7px',
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.accent,
  animation: `${pulse} 1.2s ease-in-out infinite`,
  selectors: {
    '&:nth-child(2)': { animationDelay: '0.18s' },
    '&:nth-child(3)': { animationDelay: '0.36s' },
  },
})

export const retryNotice = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
  padding: '10px 12px',
  border: `1px solid ${vars.color.accent}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.accentSoft,
  color: vars.color.accentSoftInk,
  fontSize: '13px',
})

export const jumpButton = style({
  alignSelf: 'center',
  marginBottom: '8px',
  padding: '5px 12px',
  border: `1px solid ${vars.color.borderStrong}`,
  borderRadius: vars.radius.pill,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  fontWeight: 500,
  boxShadow: vars.color.shadowSm,
  selectors: {
    '&:hover': {
      backgroundColor: vars.color.recessed,
    },
  },
})

export const composer = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  alignItems: 'end',
  gap: '8px',
  padding: '12px 16px 8px',
  borderTop: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.recessed,
})

export const composerInputShell = style({
  position: 'relative',
  display: 'grid',
})

export const input = style({
  width: '100%',
  minHeight: '50px',
  maxHeight: '148px',
  padding: '12px 14px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.surface,
  color: vars.color.ink,
  fontSize: '14.5px',
  lineHeight: 1.45,
  resize: 'none',
  selectors: {
    '&::placeholder': {
      color: vars.color.inkMuted,
    },
    '&:disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
    },
    '&:focus-visible': {
      borderColor: vars.color.accent,
      outline: `2px solid ${vars.color.accent}`,
      outlineOffset: '1px',
    },
  },
})

export const characterCount = style({
  justifySelf: 'end',
  marginTop: '4px',
  fontFamily: vars.font.mono,
  fontSize: '11px',
  color: vars.color.inkMuted,
})

export const sendButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '50px',
  height: '50px',
  border: `1px solid ${vars.color.ink}`,
  borderRadius: vars.radius.sm,
  backgroundColor: vars.color.ink,
  color: vars.color.ground,
  transition: `background-color ${vars.motion.fast} ${vars.motion.ease}, border-color ${vars.motion.fast} ${vars.motion.ease}`,
  selectors: {
    '&:hover:not(:disabled)': {
      backgroundColor: vars.color.accent,
      borderColor: vars.color.accent,
      color: vars.color.onAccent,
    },
    '&:disabled': {
      opacity: 0.4,
      cursor: 'not-allowed',
    },
  },
})

export const status = style({
  minHeight: '22px',
  padding: '4px 16px 12px',
  backgroundColor: vars.color.recessed,
  fontFamily: vars.font.mono,
  fontSize: '11.5px',
  color: vars.color.inkMuted,
})
