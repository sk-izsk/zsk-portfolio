import { vars } from '@styles/theme.css'
import { style } from '@vanilla-extract/css'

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

export const empty = style({ padding: '30px 0' })
