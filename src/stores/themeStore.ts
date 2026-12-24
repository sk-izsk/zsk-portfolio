import { readStorage, writeStorage } from '@utils/storage'
import { applyTheme, type ColourName, isColourName, type Look, themes } from '@utils/theme'
import { create } from 'zustand'

// index.html reads the same keys before the first paint.
const LOOK_KEY = 'portfolio-look'
const COLOUR_KEYS: Record<Look, string> = {
  paper: 'portfolio-paper',
  fabric: 'portfolio-fabric',
}

type ThemeStore = {
  look: Look
  // Each look keeps its own colour, so switching back and forth loses nothing.
  colours: Record<Look, ColourName>
  setColour: (name: ColourName) => void
}

export const useThemeStore = create<ThemeStore>((set) => ({
  look: 'paper',
  colours: { paper: 'pink', fabric: 'sky' },
  setColour: (name) => {
    const { look } = themes[name]

    writeStorage(LOOK_KEY, look)
    writeStorage(COLOUR_KEYS[look], name)
    applyTheme(name)
    set(({ colours }) => ({ look, colours: { ...colours, [look]: name } }))
  },
}))

export const selectTheme = ({ look, colours }: ThemeStore) => themes[colours[look]]

const readColour = (look: Look, fallback: ColourName) => {
  const name = readStorage(COLOUR_KEYS[look])

  return isColourName(name) && themes[name].look === look ? name : fallback
}

// The pages are built with the default theme. A stored choice has to come after it, so that React
// first sees what is in the HTML and then switches.
if (typeof window !== 'undefined') {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const look = readStorage(LOOK_KEY) === 'fabric' ? 'fabric' : 'paper'
  const colours = {
    paper: readColour('paper', prefersDark ? 'cherry' : 'pink'),
    fabric: readColour('fabric', prefersDark ? 'navy' : 'sky'),
  }

  applyTheme(colours[look])
  useThemeStore.setState({ look, colours })
}
