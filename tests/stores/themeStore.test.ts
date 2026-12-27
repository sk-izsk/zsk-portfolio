import { useThemeStore } from '@stores/themeStore'
import { colourNames, themes } from '@utils/theme'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const root = document.documentElement
const start = useThemeStore.getInitialState()

const load = async () => {
  vi.resetModules()
  const { look, colours } = (await import('@stores/themeStore')).useThemeStore.getState()

  return colours[look]
}

describe('themeStore', () => {
  beforeEach(() => {
    localStorage.clear()
    useThemeStore.setState(start)
  })
  afterEach(() => vi.restoreAllMocks())

  it('puts a colour and its look on the page and remembers both', async () => {
    useThemeStore.getState().setColour('meadow')

    expect(useThemeStore.getState().look).toBe('fabric')
    expect(root).toHaveAttribute('data-look', 'fabric')
    expect(root).toHaveAttribute('data-colour', 'meadow')
    expect(await load()).toBe('meadow')
  })

  it('keeps the colour of the look that is not in use', () => {
    const { setColour } = useThemeStore.getState()

    setColour('marigold')
    setColour('linen')

    expect(useThemeStore.getState().colours).toEqual({ paper: 'marigold', fabric: 'linen' })
  })

  it.each(['paper', 'fabric'] as const)(
    'starts %s with its first colour, on a dark device too',
    async (look) => {
      vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList)
      localStorage.setItem('portfolio-look', look)

      expect(await load()).toBe(colourNames.find((name) => themes[name].look === look))
    },
  )

  it.each(['purple', 'sky', 'toString'])(
    'ignores a stored colour that is not Paper: %s',
    async (name) => {
      localStorage.setItem('portfolio-paper', name)

      expect(await load()).toBe('pink')
    },
  )
})
