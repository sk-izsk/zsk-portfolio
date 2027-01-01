import { heading, scaled } from '@styles/heading'
import { vars } from '@styles/theme.css'
import { MOTION_QUERY, PHONE_QUERY, REDUCED_MOTION_QUERY } from '@utils/media'
import { globalStyle, keyframes, style } from '@vanilla-extract/css'

const settle = keyframes({
  from: { opacity: 0, transform: 'translate3d(24px, 18px, 0)' },
  to: { opacity: 1, transform: 'translate3d(0, 0, 0)' },
})

export const screen = style({
  width: 'calc(100% - clamp(40px, 10vw, 160px))',
  maxWidth: 1320,
  marginInline: 'auto',
  paddingBottom: 'clamp(64px, 9vw, 120px)',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, .88fr) minmax(0, 1.12fr)',
  columnGap: 'clamp(30px, 5vw, 76px)',
  alignItems: 'start',
  paddingTop: 'clamp(36px, 5vw, 76px)',
  '@media': { [PHONE_QUERY]: { gridTemplateColumns: 'minmax(0, 1fr)', columnGap: 0 } },
})
export const pageTitle = style({
  ...heading,
  display: 'block',
  maxWidth: '100%',
  fontSize: scaled('clamp(54px, 8vw, 116px)'),
  lineHeight: 0.86,
  letterSpacing: '-0.055em',
  color: vars.color.ink,
  marginBottom: 0,
  gridColumn: '1',
  gridRow: '1',
  alignSelf: 'end',
  '@media': {
    [PHONE_QUERY]: {
      gridColumn: '1',
      gridRow: '1',
      fontSize: scaled('clamp(48px, 12vw, 72px)'),
      marginBottom: 22,
    },
  },
})
export const home = style({ display: 'contents' })
export const cover = style({ display: 'contents' })
export const intro = style({
  gridColumn: '1',
  gridRow: '2',
  alignSelf: 'center',
  padding: 'clamp(24px, 3vw, 42px) 0 28px',
  '@media': { [PHONE_QUERY]: { gridColumn: '1', gridRow: '2', padding: '18px 0 26px' } },
})
export const location = style({
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  margin: '0 0 34px',
  fontFamily: vars.font.code,
  fontSize: 13,
  letterSpacing: '.04em',
})
export const locationMark = style({ width: 10, height: 10, background: vars.color.ring })
export const role = style({
  ...heading,
  fontSize: scaled('clamp(25px, 3vw, 42px)'),
  maxWidth: '14ch',
  margin: 0,
})
export const summary = style({
  maxWidth: '44ch',
  marginTop: 20,
  lineHeight: 1.55,
  fontSize: scaled('clamp(16px, 1.3vw, 19px)'),
})
export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '14px 24px',
  marginTop: 30,
})
export const primaryAction = style({
  display: 'inline-flex',
  gap: 24,
  alignItems: 'center',
  padding: '15px 18px',
  background: vars.color.ink,
  color: vars.color.onInk,
  textDecoration: 'none',
  fontWeight: 700,
  ':hover': { background: vars.color.ring },
})
export const textAction = style({
  color: vars.color.ink,
  textUnderlineOffset: 5,
  textDecorationThickness: 1,
})
export const print = style({
  gridColumn: '2',
  gridRow: '1 / span 2',
  position: 'relative',
  minHeight: 440,
  overflow: 'hidden',
  background: '#203bdc',
  vars: { '--pointer-x': '0px', '--pointer-y': '0px' },
  '@media': {
    [PHONE_QUERY]: { gridColumn: '1', gridRow: '3', minHeight: 0, aspectRatio: '1 / 1' },
  },
})
export const doorPrint = style({
  display: 'block',
  width: '100%',
  height: '100%',
  minHeight: 440,
  transform: 'translate(var(--pointer-x), var(--pointer-y))',
  transition: 'transform 300ms ease-out',
  '@media': {
    [REDUCED_MOTION_QUERY]: { transition: 'none', transform: 'none' },
    [PHONE_QUERY]: { minHeight: 0 },
  },
})
export const frameBack = style({
  transformOrigin: '337px 300px',
  '@media': { [MOTION_QUERY]: { animation: `${settle} 600ms cubic-bezier(.2,.7,.2,1) both` } },
})
export const frameMid = style({
  transformOrigin: '337px 300px',
  '@media': {
    [MOTION_QUERY]: { animation: `${settle} 600ms 100ms cubic-bezier(.2,.7,.2,1) both` },
  },
})
export const section = style({ gridColumn: '1 / -1', marginTop: 'clamp(76px, 11vw, 154px)' })
export const sectionHeading = style({
  display: 'grid',
  gridTemplateColumns: '72px minmax(0, 1fr) auto',
  alignItems: 'baseline',
  gap: 16,
  paddingBottom: 15,
  borderBottom: `1px solid ${vars.color.line}`,
  fontFamily: vars.font.code,
  fontSize: 13,
  '@media': { [PHONE_QUERY]: { gridTemplateColumns: '48px minmax(0,1fr)', gap: 9 } },
})
export const projectList = style({
  listStyle: 'none',
  padding: 0,
  margin: 0,
})
export const number = style({ fontFamily: vars.font.code, fontSize: 12, color: vars.color.ring })
export const projectTitle = style({ ...heading, fontSize: scaled('clamp(18px, 2.3vw, 30px)') })
export const projectKind = style({
  fontFamily: vars.font.code,
  fontSize: 12,
  color: '#44443f',
})
export const arrow = style({ justifySelf: 'end', transition: 'transform 180ms' })
export const jobs = style({
  listStyle: 'none',
  padding: 0,
  margin: 0,
})
export const jobDates = style({ fontFamily: vars.font.code, fontSize: 12, color: '#44443f' })
export const jobRole = style({ ...heading, fontSize: scaled('clamp(18px, 2vw, 27px)') })
export const jobCompany = style({
  justifySelf: 'end',
  fontFamily: vars.font.code,
  fontSize: 13,
  '@media': { [PHONE_QUERY]: { gridColumn: '2', gridRow: '1' } },
})
export const demoInvite = style({
  display: 'grid',
  gridTemplateColumns: '72px minmax(0, 1fr) 24px',
  gap: 16,
  alignItems: 'center',
  marginTop: 'clamp(72px, 10vw, 140px)',
  padding: '25px 0',
  color: vars.color.ink,
  textDecoration: 'none',
  borderTop: `1px solid ${vars.color.line}`,
  borderBottom: `1px solid ${vars.color.line}`,
  gridColumn: '1 / -1',
  '@media': { [PHONE_QUERY]: { gridTemplateColumns: '42px minmax(0,1fr) 20px', gap: 10 } },
})

globalStyle(`${primaryAction} > span, ${textAction} > span`, {
  display: 'inline-block',
  transition: 'transform 180ms',
})
globalStyle(`${primaryAction}:hover > span, ${textAction}:hover > span`, {
  transform: 'translate(4px, -4px)',
})
globalStyle(`${textAction} > span`, { marginLeft: 6 })
globalStyle(`${sectionHeading} > span, ${demoInvite} > span:first-child`, {
  color: vars.color.ring,
})
globalStyle(`${sectionHeading} > h2`, {
  ...heading,
  fontSize: scaled('clamp(26px, 3vw, 42px)'),
  margin: 0,
})
globalStyle(`${sectionHeading} > a`, { color: vars.color.ink, textDecoration: 'none' })
globalStyle(`${projectList} > li`, { borderBottom: `1px solid ${vars.color.line}` })
globalStyle(`${projectList} > li > a`, {
  display: 'grid',
  gridTemplateColumns: '72px minmax(0, 1fr) minmax(110px, .35fr) 24px',
  alignItems: 'center',
  gap: 16,
  minHeight: 76,
  color: vars.color.ink,
  textDecoration: 'none',
  transition: 'color 180ms',
})
globalStyle(`${projectList} > li > a:hover`, { color: vars.color.ring })
globalStyle(
  `${projectList} > li > a:hover > span:last-child, ${demoInvite}:hover > span:last-child`,
  { transform: 'translate(4px, -4px)' },
)
globalStyle(`${jobs} > li`, {
  display: 'grid',
  gridTemplateColumns: 'minmax(130px, .7fr) minmax(0, 1.2fr) minmax(100px, .7fr)',
  gap: 18,
  padding: '20px 0',
  borderBottom: `1px solid ${vars.color.line}`,
  alignItems: 'baseline',
})
globalStyle(`${demoInvite} > strong`, { ...heading, fontSize: scaled('clamp(24px, 4vw, 54px)') })
globalStyle(`${demoInvite} > span:last-child`, {
  justifySelf: 'end',
  transition: 'transform 180ms',
})

globalStyle(`${projectList} > li > a`, {
  '@media': {
    [PHONE_QUERY]: {
      gridTemplateColumns: '42px minmax(0,1fr) 24px',
      gap: '4px 10px',
      minHeight: 72,
    },
  },
})
globalStyle(`${projectList} > li > a > ${number}`, {
  '@media': { [PHONE_QUERY]: { gridColumn: '1', gridRow: '1 / span 2' } },
})
globalStyle(`${projectList} > li > a > ${projectTitle}`, {
  '@media': { [PHONE_QUERY]: { gridColumn: '2', gridRow: '1', minWidth: 0 } },
})
globalStyle(`${projectList} > li > a > ${projectKind}`, {
  '@media': { [PHONE_QUERY]: { display: 'block', gridColumn: '2', gridRow: '2' } },
})
globalStyle(`${projectList} > li > a > ${arrow}`, {
  '@media': { [PHONE_QUERY]: { gridColumn: '3', gridRow: '1' } },
})
globalStyle(`${jobs} > li`, {
  '@media': { [PHONE_QUERY]: { gridTemplateColumns: '1fr auto', gap: '5px 12px' } },
})
