import { readStorage, writeStorage } from '@utils/storage'
import { applyTheme, isThemeMode, type ThemeMode } from '@utils/theme'
import { create } from 'zustand'

// index.html reads the same key before the first paint.
export const THEME_KEY = 'portfolio-theme'

type ThemeStore = {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
  toggleMode: () => void
}

export const useThemeStore = create<ThemeStore>((set) => ({
  mode: 'light',
  setMode: (mode) => {
    writeStorage(THEME_KEY, mode)
    applyTheme(mode)
    set({ mode })
  },
  toggleMode: () =>
    set((state) => {
      const next: ThemeMode = state.mode === 'light' ? 'dark' : 'light'

      writeStorage(THEME_KEY, next)
      applyTheme(next)
      return { mode: next }
    }),
}))

if (typeof window !== 'undefined') {
  const saved = readStorage(THEME_KEY)
  const mode: ThemeMode = isThemeMode(saved) ? saved : 'light'

  applyTheme(mode)
  useThemeStore.setState({ mode })
}
