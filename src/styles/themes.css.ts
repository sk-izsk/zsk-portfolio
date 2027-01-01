import { vars } from '@styles/theme.css'
import { themes } from '@utils/theme'
import { createGlobalTheme, globalStyle } from '@vanilla-extract/css'

const { color, kind, font, radius, space, motion } = vars

createGlobalTheme(':root', font, {
  display: '"Space Grotesk", system-ui, -apple-system, sans-serif',
  body: '"IBM Plex Sans", system-ui, -apple-system, sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
})

createGlobalTheme(':root', radius, {
  xs: '2px',
  sm: '4px',
  md: '8px',
  pill: '9999px',
})

createGlobalTheme(':root', space, {
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
})

createGlobalTheme(':root', motion, {
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  fast: '150ms',
  normal: '260ms',
  slow: '380ms',
})

createGlobalTheme(':root', { color, kind }, { color: themes.light.color, kind: themes.light.kind })
globalStyle(':root', { colorScheme: 'light' })

createGlobalTheme(
  ':root[data-theme="dark"]',
  { color, kind },
  { color: themes.dark.color, kind: themes.dark.kind },
)
globalStyle(':root[data-theme="dark"]', { colorScheme: 'dark' })
