import { vars } from '@styles/theme.css'
import { PALETTE } from '@utils/palette'
import { createGlobalTheme } from '@vanilla-extract/css'

const { font, ...colourVars } = vars

createGlobalTheme(':root', colourVars, {
  color: {
    ground: PALETTE.bone,
    ink: PALETTE.ink,
    onInk: PALETTE.bone,
    paper: PALETTE.paper,
    text: PALETTE.ink,
    soft: PALETTE.line,
    hot: PALETTE.blue,
    onHot: PALETTE.bone,
    line: PALETTE.line,
    shadow: 'rgba(23, 23, 20, 0.14)',
    rig: PALETTE.ink,
    onRig: PALETTE.bone,
    tint: PALETTE.bone,
    deep: PALETTE.ink,
    flash: PALETTE.acid,
    ring: PALETTE.blue,
  },
  kind: {
    plain: { background: PALETTE.paper, text: PALETTE.ink },
    0: { background: PALETTE.blue, text: PALETTE.bone },
    1: { background: PALETTE.bone, text: PALETTE.ink },
    2: { background: PALETTE.acid, text: PALETTE.ink },
    3: { background: PALETTE.blue, text: PALETTE.bone },
    4: { background: PALETTE.ink, text: PALETTE.bone },
  },
})

createGlobalTheme(':root', font, {
  body: 'Inter, Helvetica Neue, Arial, sans-serif',
  code: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  display: 'Inter, Helvetica Neue, Arial, sans-serif',
  weight: '800',
  tracking: '-0.065em',
  scale: '1',
  leading: '0.96',
})
