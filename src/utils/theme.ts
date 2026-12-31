// Paper is print: ink, dots and flat colour. Fabric is cloth: sheets, stitches and a clothesline.
export type Look = 'paper' | 'fabric'

interface PageColours {
  ground: string
  ink: string
  paper: string
  text: string
  soft: string
  hot: string
  line: string
}

// The five printing colours of a Paper set, and the flash its demos use.
interface PaperColours {
  ground: string
  ink: string
  light: string
  soft: string
  hot: string
  mid: string
  bright: string
  flash: string
}

// A sheet: its colour, the text on it, and the big print it gets on the clothesline.
type Sheet = [background: string, text: string, print: string]

interface FabricColours {
  ground: string
  ink: string
  rig: string
  ring: string
  sheets: Record<'strong' | 'sunny' | 'red' | 'soft' | 'deep', Sheet>
}

const CREAM = '#fff3d6'
const CLOTH_SHADOW = 'rgba(6, 20, 45, 0.2)'

const toKind = ([background, text]: readonly string[]) => ({ background, text })

const createPaper = (
  colours: PaperColours,
  // A dark set keeps the cards and cloths of its bright twin, but has its own page and dots.
  dark?: { page: PageColours; dots: { ink: string; hot: string; extra: string } },
) => {
  const { ground, ink, light, soft, hot, mid, bright, flash } = colours
  const page = dark?.page ?? { ground, ink, paper: light, text: ink, soft, hot, line: ink }

  return {
    look: 'paper' as Look,
    isDark: Boolean(dark),
    color: {
      ...page,
      onInk: dark ? page.ground : light,
      onHot: dark ? page.ground : '#fff',
      shadow: dark ? 'rgba(0, 0, 0, 0.5)' : `${ink}42`,
      // The dark box the working demos sit in.
      rig: dark ? page.paper : ink,
      onRig: light,
      tint: ground,
      deep: ink,
      flash,
      ring: mid,
    },
    kind: {
      plain: toKind([page.paper, page.text]),
      0: toKind(dark ? [page.ink, page.ground] : [ink, light]),
      1: toKind([page.soft, page.text]),
      2: toKind([hot, '#fff']),
      3: toKind([mid, light]),
      4: toKind([bright, ink]),
    },
    // What the drawings are printed with. The page colours are too few for a portrait.
    inks: dark
      ? { ...dark.dots, light, accent: dark.dots.hot }
      : { ink, light, hot, extra: hot, accent: hot },
    // The sheets on the projects line, in order. No two neighbours share a colour.
    cloths: [
      { cloth: light, print: hot },
      { cloth: mid, print: soft },
      { cloth: hot, print: light },
      { cloth: soft, print: mid },
      { cloth: ink, print: bright },
      { cloth: bright, print: ink },
      { cloth: light, print: ink },
      { cloth: soft, print: hot },
    ],
  }
}

const createFabric = (
  { ground, ink, rig, ring, sheets }: FabricColours,
  dark?: { page: PageColours; stitch: string },
) => {
  const { strong, sunny, red, soft, deep } = sheets
  const page = dark?.page ?? {
    ground,
    ink,
    paper: '#fff',
    text: ink,
    soft: sunny[0],
    hot: red[0],
    line: ink,
  }

  return {
    look: 'fabric' as Look,
    isDark: Boolean(dark),
    color: {
      ...page,
      onInk: dark ? page.ground : '#fff',
      onHot: dark ? page.ground : '#fff',
      shadow: CLOTH_SHADOW,
      rig: dark ? page.paper : rig,
      onRig: '#fff',
      tint: sunny[0],
      deep: ink,
      flash: '#ff5a3c',
      ring,
    },
    kind: {
      plain: toKind(['#fff', ink]),
      0: toKind(strong),
      1: toKind(sunny),
      2: toKind(red),
      3: toKind(soft),
      4: toKind(deep),
    },
    inks: {
      ink: dark?.stitch ?? ink,
      light: '#ffffff',
      hot: sunny[0],
      extra: red[0],
      accent: soft[0],
    },
    cloths: [
      { cloth: '#ffffff', print: red[0] },
      { cloth: sunny[0], print: sunny[2] },
      { cloth: red[0], print: red[2] },
      { cloth: strong[0], print: strong[2] },
      { cloth: deep[0], print: deep[2] },
      { cloth: soft[0], print: soft[2] },
      { cloth: '#ffffff', print: strong[0] },
      { cloth: sunny[0], print: red[0] },
    ],
  }
}

const pink: PaperColours = {
  ground: '#f3a9bb',
  ink: '#3b0a1d',
  light: '#fff4f2',
  soft: '#f9c9d4',
  hot: '#d3123f',
  mid: '#7d1334',
  bright: '#ff6f87',
  flash: '#ff3d63',
}

const mint: PaperColours = {
  ground: '#8fd3b4',
  ink: '#0d3024',
  light: '#f6fff8',
  soft: '#bfe8d4',
  hot: '#a82c12',
  mid: '#1d6b50',
  bright: '#ffcf5c',
  flash: '#ff5a3c',
}

const sky: FabricColours = {
  ground: '#58b3ea',
  ink: '#0b2038',
  rig: '#16357f',
  ring: '#3a5cb0',
  sheets: {
    strong: ['#1d4fc4', '#fff', '#ffd1e0'],
    sunny: ['#ffc72e', '#0b2038', '#16357f'],
    red: ['#c92a10', '#fff', '#ffe9c9'],
    soft: ['#ff9fc0', '#5c0d26', '#7a1230'],
    deep: ['#0b6b4a', '#fff', '#ffe08a'],
  },
}

const linen: FabricColours = {
  ground: '#d9cfbd',
  ink: '#22262e',
  rig: '#2e3a4d',
  ring: '#5f7290',
  sheets: {
    strong: ['#1d3b66', '#fff', '#efb9a0'],
    sunny: ['#e3a92c', '#22262e', '#22262e'],
    red: ['#a8321f', '#fff', '#ffe9c9'],
    soft: ['#efb9a0', '#4f1710', '#8a2617'],
    deep: ['#3f6b4d', '#fff', '#ffe08a'],
  },
}

// Every colour set, in the order the theme panel shows them. The first of each look is what new
// visitors get.
export const themes = {
  pink: createPaper(pink),
  marigold: createPaper({
    ground: '#f7b733',
    ink: '#14204a',
    light: '#fffaf0',
    soft: '#fbd884',
    hot: '#b3240f',
    mid: '#2c4a9e',
    bright: '#9dbcff',
    flash: '#ff5a3c',
  }),
  tangerine: createPaper({
    ground: '#ff9156',
    ink: '#33102f',
    light: '#fff6ec',
    soft: '#ffc09c',
    hot: '#8a0f4c',
    mid: '#5a2a73',
    bright: '#ffd25e',
    flash: '#ff4d6d',
  }),
  mint: createPaper(mint),
  lilac: createPaper({
    ground: '#bdb0f5',
    ink: '#22124f',
    light: '#fbf9ff',
    soft: '#dcd5fb',
    hot: '#b3220d',
    mid: '#5a3fc0',
    bright: '#ff9d7a',
    flash: '#ff5a3c',
  }),
  stone: createPaper({
    ground: '#d8dad5',
    ink: '#17191c',
    light: '#ffffff',
    soft: '#ebece8',
    hot: '#c02a0e',
    mid: '#4b5058',
    bright: '#9aa0a8',
    flash: '#ff5a3c',
  }),
  cherry: createPaper(pink, {
    page: {
      ground: '#2c0615',
      ink: '#ffd3dc',
      paper: '#4a1026',
      text: '#ffe6ea',
      soft: '#6d1c3a',
      hot: '#ff5c78',
      line: '#8a2f4e',
    },
    dots: { ink: '#e52d50', hot: '#ffa3b5', extra: '#8a1f42' },
  }),
  forest: createPaper(mint, {
    page: {
      ground: '#08211a',
      ink: '#d9f7e8',
      paper: '#12402f',
      text: '#e9fbf2',
      soft: '#1d5a44',
      hot: '#7be8bd',
      line: '#2f7a5e',
    },
    dots: { ink: '#2fa67c', hot: '#a5ecca', extra: '#1b5a44' },
  }),
  sky: createFabric(sky),
  meadow: createFabric({
    ground: '#7cc47f',
    ink: '#0e2e1c',
    rig: '#17502f',
    ring: '#347d4f',
    sheets: {
      strong: ['#1f3f8f', '#fff', '#ffb3cf'],
      sunny: ['#ffd23f', '#0e2e1c', '#14532f'],
      red: ['#c8352b', '#fff', '#ffe9c9'],
      soft: ['#ffb3cf', '#5c0d26', '#8a1238'],
      deep: ['#14532f', '#fff', '#ffe08a'],
    },
  }),
  lavender: createFabric({
    ground: '#b7a4ee',
    ink: '#25124d',
    rig: '#3d2378',
    ring: '#7455c9',
    sheets: {
      strong: ['#6a2a86', '#fff', '#ffc2d6'],
      sunny: ['#ffcf4a', '#25124d', '#3d2378'],
      red: ['#a12a63', '#fff', '#ffe3ee'],
      soft: ['#ffc2d6', '#5a1038', '#a12a63'],
      deep: ['#8fe0c2', '#25124d', '#3d2378'],
    },
  }),
  apricot: createFabric({
    ground: '#ffab73',
    ink: '#1f2547',
    rig: '#2a3270',
    ring: '#5560b0',
    sheets: {
      strong: ['#127a7d', '#fff', '#ffe9c9'],
      sunny: ['#ffdc63', '#1f2547', '#1f2f73'],
      red: ['#b4303c', '#fff', '#ffe9c9'],
      soft: ['#ffd9c2', '#5c1420', '#b4303c'],
      deep: ['#1f2f73', '#fff', '#ffdc63'],
    },
  }),
  sunshine: createFabric({
    ground: '#ffcc3d',
    ink: '#1b2350',
    rig: '#26357d',
    ring: '#5166b8',
    sheets: {
      strong: ['#1d4fc4', '#fff', '#ffe08a'],
      sunny: ['#ffa873', '#1b2350', '#1b2350'],
      red: ['#b5231a', '#fff', '#ffe9c9'],
      soft: ['#ffb8c8', '#5c0d26', '#8a1238'],
      deep: ['#0b6b4a', '#fff', '#ffe08a'],
    },
  }),
  linen: createFabric(linen),
  navy: createFabric(sky, {
    page: {
      ground: '#0d1c3d',
      ink: CREAM,
      paper: '#1b3266',
      text: '#fff',
      soft: '#34549b',
      hot: '#ffc72e',
      line: '#49659f',
    },
    stitch: '#3f6fe0',
  }),
  charcoal: createFabric(linen, {
    page: {
      ground: '#23262c',
      ink: CREAM,
      paper: '#383d46',
      text: '#fff',
      soft: '#555c68',
      hot: '#ffc54d',
      line: '#6b7482',
    },
    stitch: '#7c8794',
  }),
}

export type Theme = ReturnType<typeof createPaper>
export type ColourName = keyof typeof themes

export const isColourName = (name: string | null): name is ColourName =>
  name !== null && Object.hasOwn(themes, name)

export const colourNames = Object.keys(themes) as ColourName[]

const code = '"JetBrains Mono", ui-monospace, monospace'

const paperFont = {
  code,
  body: '"Schibsted Grotesk", system-ui, sans-serif',
  display: '"Schibsted Grotesk", system-ui, sans-serif',
  weight: '800',
  tracking: '-0.035em',
  // Bowlby One is much wider than Schibsted Grotesk, so headings scale to match.
  scale: '1',
  leading: '1',
}

const fabricFont = {
  code,
  body: 'Figtree, system-ui, sans-serif',
  display: '"Bowlby One", system-ui, sans-serif',
  weight: '400',
  tracking: '0',
  scale: '0.78',
  leading: '1.1',
}

export const fonts = { paper: paperFont, fabric: fabricFont }

export const displayFont: Record<Look, (size: number) => string> = {
  paper: (size) => `900 ${size}px "Schibsted Grotesk", sans-serif`,
  fabric: (size) => `400 ${size}px "Bowlby One", sans-serif`,
}

// A canvas draws with whatever font is ready, so it has to wait for the real one.
export const loadDisplayFont = (look: Look) => {
  const fonts =
    look === 'paper'
      ? [displayFont.paper(40), '800 40px "Schibsted Grotesk"']
      : [displayFont[look](40)]

  return Promise.all(fonts.map((font) => document.fonts.load(font))).then(
    () => undefined,
    // Offline, the fallback font is still better than no drawing.
    () => undefined,
  )
}

// The colours hang off the page's root element, so index.html can set them before anything paints.
export const applyTheme = (name: ColourName) => {
  const { look, color } = themes[name]

  Object.assign(document.documentElement.dataset, { look, colour: name })
  // Phones paint the browser's own bar with this.
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color.ground)
}
