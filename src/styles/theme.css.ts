import { createGlobalTheme, createVar } from '@vanilla-extract/css'

export const palette = {
  color: {
    wall: '#dfe4ea',
    wallLow: '#cfd6de',
    floor: '#b9c2cd',
    ink: '#17213a',
    white: '#ffffff',
    refused: '#ff5a4d',
    allowed: '#43e08f',
  },
  room: {
    projects: '#ffc62e',
    about: '#ff7d5c',
    blog: '#3fc98a',
    contact: '#6fb6ff',
    desk: '#ff9fc6',
  },
  light: {
    projects: '#fff0bd',
    about: '#ffe0d6',
    blog: '#d3f6e4',
    contact: '#dceeff',
    desk: '#ffe3ef',
  },
}

export const vars = createGlobalTheme(':root', {
  ...palette,
  font: {
    body: "'Host Grotesk', system-ui, sans-serif",
    // For real code only, such as a code block in an answer from Ask AI.
    code: 'ui-monospace, monospace',
  },
  ease: {
    swing: 'cubic-bezier(.3,1.35,.5,1)',
    heavy: 'cubic-bezier(.7,0,.2,1)',
  },
})

// The colour of the room the page is in, and its light.
export const room = createVar()
export const light = createVar()

// The focus ring. An area with an ink background sets it to white.
export const focusRing = createVar()
