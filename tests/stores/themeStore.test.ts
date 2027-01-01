import { THEME_KEY, useThemeStore } from '@stores/themeStore'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const root = document.documentElement

const loadStore = async () => {
  vi.resetModules()
  return (await import('@stores/themeStore')).useThemeStore.getState()
}

describe('themeStore', () => {
  beforeEach(() => {
    localStorage.clear()
    delete root.dataset.theme
    useThemeStore.setState({ mode: 'light' })
  })
  afterEach(() => vi.restoreAllMocks())

  it('sets data-theme on the root element and persists the choice', async () => {
    useThemeStore.getState().setMode('dark')

    expect(useThemeStore.getState().mode).toBe('dark')
    expect(root).toHaveAttribute('data-theme', 'dark')
    expect(localStorage.getItem(THEME_KEY)).toBe('dark')
    expect((await loadStore()).mode).toBe('dark')
  })

  it('toggles cleanly between light and dark modes', () => {
    useThemeStore.getState().toggleMode()
    expect(useThemeStore.getState().mode).toBe('dark')
    expect(root).toHaveAttribute('data-theme', 'dark')

    useThemeStore.getState().toggleMode()
    expect(useThemeStore.getState().mode).toBe('light')
    expect(root).toHaveAttribute('data-theme', 'light')
  })

  it('defaults to light when storage is empty or holds an unknown value', async () => {
    expect((await loadStore()).mode).toBe('light')

    localStorage.setItem(THEME_KEY, 'sepia')
    expect((await loadStore()).mode).toBe('light')
  })
})
