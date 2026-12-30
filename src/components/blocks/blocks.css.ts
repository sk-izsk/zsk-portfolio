import { heading, scaled } from '@styles/heading'
import { inFabric, vars } from '@styles/theme.css'
import { GUTTER } from '@utils/gutter'
import { PHONE_QUERY } from '@utils/media'
import { keyframes, style } from '@vanilla-extract/css'

const sway = keyframes({
  '20%': { transform: 'skewX(-4deg) scaleY(0.985)' },
  '45%': { transform: 'skewX(3deg)' },
  '70%': { transform: 'skewX(-1.6deg)' },
  '100%': { transform: 'none' },
})

const CLOTH_SHADOW = '12px 16px 0 rgba(6, 20, 45, 0.2)'

const { plain, 0: first, 1: second, 2: third, 3: fourth, 4: fifth } = vars.kind

export const colours = [plain, first, second, third, fourth, fifth].map(({ background, text }) =>
  style({ background, color: text }),
)

export const filter = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'end',
  gap: '14px 24px',
  margin: '26px 0',
})

export const search = style({
  flex: '1 1 240px',
  maxWidth: 380,
  fontWeight: 800,
})

export const kinds = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
})

export const kind = style({
  position: 'relative',
  padding: '13px 16px',
  border: 0,
  fontWeight: 800,
  selectors: {
    // Above its neighbours, because the line slides over them. See useMarkGlide.ts.
    '&[aria-pressed="true"], &:hover': { zIndex: 1 },
    '&[aria-pressed="true"]::after': {
      content: '',
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 6,
      background: vars.color.hot,
    },
  },
})

export const allKinds = style({
  background: vars.color.paper,
  color: vars.color.text,
})

export const groupTitle = style({ margin: '44px 0 18px' })

export const empty = style({ padding: '30px 0' })

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
  selectors: {
    // Room for the ropes, which run off both sides of the page.
    [inFabric]: {
      gap: '58px 30px',
      margin: `0 calc(${GUTTER} * -1)`,
      padding: `26px ${GUTTER} 20px`,
      overflowX: 'clip',
    },
  },
})

export const cell = style({
  position: 'relative',
  selectors: {
    [`${inFabric}::before`]: {
      content: '',
      position: 'absolute',
      top: -9,
      left: '-100vw',
      right: '-100vw',
      height: 4,
      background: '#fff',
    },
  },
})

export const block = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  width: '100%',
  height: '100%',
  minHeight: 230,
  padding: 22,
  border: 0,
  textAlign: 'left',
  textDecoration: 'none',
  transition: 'transform 0.18s',
  selectors: {
    '&:hover, &:focus-visible': {
      zIndex: 1,
      transform: 'translate(-6px, -6px)',
      boxShadow: `6px 6px 0 ${vars.color.shadow}`,
    },
    [inFabric]: {
      zIndex: 1,
      paddingTop: 30,
      transformOrigin: '50% -9px',
      boxShadow: CLOTH_SHADOW,
    },
    [`${inFabric}:hover, ${inFabric}:focus-visible`]: {
      transform: 'none',
      boxShadow: CLOTH_SHADOW,
      animation: `${sway} 1.5s ease-in-out`,
    },
    // The two pegs.
    [`${inFabric}::before, ${inFabric}::after`]: {
      content: '',
      position: 'absolute',
      top: -20,
      left: '14%',
      width: 9,
      height: 32,
      background: '#d99a4e',
      boxShadow: 'inset -3px 0 0 #b67a35',
    },
    [`${inFabric}::after`]: { left: 'auto', right: '14%' },
  },
  '@media': {
    [PHONE_QUERY]: { minHeight: 170 },
  },
})

export const blockTitle = style({
  ...heading,
  fontSize: scaled('clamp(23px, 2vw, 30px)'),
  lineHeight: 1.05,
  overflowWrap: 'anywhere',
})

export const longTitle = style({
  fontSize: scaled('22px'),
  letterSpacing: '-0.02em',
  lineHeight: 1.14,
})

export const blockNote = style({
  marginTop: 'auto',
  fontSize: 15,
})
