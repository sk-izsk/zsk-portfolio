import { vars } from '@styles/theme.css'
import { type ColourName, colourNames, fonts, themes } from '@utils/theme'
import { createGlobalTheme, globalStyle } from '@vanilla-extract/css'

const { font, ...colourVars } = vars

const setColours = (selector: string, name: ColourName) => {
  const { color, kind, isDark } = themes[name]

  createGlobalTheme(selector, colourVars, { color, kind })
  globalStyle(selector, { colorScheme: isDark ? 'dark' : 'light' })
}

createGlobalTheme(':root', font, fonts.paper)
createGlobalTheme(':root[data-look="fabric"]', font, fonts.fabric)

// Without a script nothing sets a colour, so the page needs one to start with.
setColours(':root', 'pink')

for (const name of colourNames) {
  setColours(`:root[data-colour="${name}"]`, name)
}
