import { vars } from '@styles/theme.css'
import { createGlobalTheme } from '@vanilla-extract/css'

const { font, ...colourVars } = vars

createGlobalTheme(':root', colourVars, {
  color: {
    ground: '#f8f7f2',
    ink: '#171714',
    onInk: '#f8f7f2',
    paper: '#fffefa',
    text: '#171714',
    soft: '#d7d5cd',
    hot: '#203bdc',
    onHot: '#f8f7f2',
    line: '#d7d5cd',
    shadow: 'rgba(23, 23, 20, 0.14)',
    rig: '#171714',
    onRig: '#f8f7f2',
    tint: '#f8f7f2',
    deep: '#171714',
    flash: '#e1ff55',
    ring: '#203bdc',
  },
  kind: {
    plain: { background: '#fffefa', text: '#171714' },
    0: { background: '#203bdc', text: '#f8f7f2' },
    1: { background: '#f8f7f2', text: '#171714' },
    2: { background: '#e1ff55', text: '#171714' },
    3: { background: '#203bdc', text: '#f8f7f2' },
    4: { background: '#171714', text: '#f8f7f2' },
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
