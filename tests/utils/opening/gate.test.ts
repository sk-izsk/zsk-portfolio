import { shouldPlayOpening } from '@utils/opening/gate'
import type { Look } from '@utils/theme'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import page from '../../../index.html?raw'

const script = page.match(/<script>(.*?)<\/script>/s)![1]
const originalMatchMedia = window.matchMedia
const looks: Look[] = ['paper', 'fabric']

const setMotion = (allowed: boolean) => {
  window.matchMedia = (query: string) =>
    ({
      matches: allowed && query === '(prefers-reduced-motion: no-preference)',
      media: query,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}

const setLook = (look: Look) => {
  if (look === 'fabric') {
    localStorage.setItem('portfolio-look', 'fabric')
  } else {
    localStorage.removeItem('portfolio-look')
  }
}

const runInlineScript = () => {
  new Function(script)()
}

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
  history.replaceState({}, '', '/')
  delete document.documentElement.dataset.opening
  setMotion(true)
})

const blockedStorage = () => ({
  getItem() {
    throw new Error('blocked')
  },
  setItem() {
    throw new Error('blocked')
  },
  removeItem() {},
  clear() {},
  key: () => null,
  length: 0,
})

afterEach(() => {
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }))
  delete document.documentElement.dataset.opening
  vi.unstubAllGlobals()
  localStorage.clear()
  history.replaceState({}, '', '/')
  window.matchMedia = originalMatchMedia
  vi.restoreAllMocks()
  vi.clearAllTimers()
  vi.useRealTimers()
})

describe('shouldPlayOpening', () => {
  type Options = Parameters<typeof shouldPlayOpening>[0]
  const valid: Options = { state: 'wait', canAnimate: true, scrollTop: 0 }
  const cases: Array<[string, Options]> = [
    ['another state', { ...valid, state: 'play' }],
    ['no state', { ...valid, state: undefined }],
    ['reduced motion', { ...valid, canAnimate: false }],
    ['scrolled down', { ...valid, scrollTop: 20 }],
  ]

  it('plays only for the waiting opening at the top with motion allowed', () => {
    expect(shouldPlayOpening(valid)).toBe(true)
  })

  it.each(cases)('does not play for %s', (_, options) => {
    expect(shouldPlayOpening(options)).toBe(false)
  })
})

describe('the inline opening hold', () => {
  it.each(looks)('holds on Home for %s', (look) => {
    setLook(look)

    for (const path of ['/', '/fr', '/fr/']) {
      history.replaceState({}, '', path)
      delete document.documentElement.dataset.opening
      runInlineScript()

      expect(document.documentElement.dataset.opening).toBe('wait')
    }
  })

  it.each(looks)('does not hold off the top of Home for %s', (look) => {
    setLook(look)

    for (const path of ['/about', '/#about', '/?chat', '/fr#about']) {
      history.replaceState({}, '', path)
      delete document.documentElement.dataset.opening
      runInlineScript()

      expect(document.documentElement.dataset.opening).toBeUndefined()
    }
  })

  it.each(looks)('holds again on every later %s load', (look) => {
    setLook(look)
    // Left behind by the version that played once per look.
    localStorage.setItem('portfolio-visited', 'yes')
    localStorage.setItem('portfolio-visited-fabric', 'yes')
    runInlineScript()

    expect(document.documentElement.dataset.opening).toBe('wait')
  })

  it.each(['reload', 'navigate'])('only sends a reload back to the top: %s', (type) => {
    history.scrollRestoration = 'auto'
    vi.stubGlobal('performance', { getEntriesByType: () => [{ type }] })
    runInlineScript()

    expect(history.scrollRestoration).toBe(type === 'reload' ? 'manual' : 'auto')
  })

  it.each(looks)('does not hold with reduced motion for %s', (look) => {
    setLook(look)
    setMotion(false)
    runInlineScript()

    expect(document.documentElement.dataset.opening).toBeUndefined()
  })

  it.each(looks)('does not hold when storage is blocked for %s', (look) => {
    setLook(look)
    vi.stubGlobal('localStorage', blockedStorage())
    runInlineScript()

    expect(document.documentElement.dataset.opening).toBeUndefined()
  })

  it.each(looks)('releases the hold on a key press for %s', (look) => {
    setLook(look)
    runInlineScript()
    expect(document.documentElement.dataset.opening).toBe('wait')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }))

    expect(document.documentElement.dataset.opening).toBeUndefined()
  })

  it.each(looks)('releases the hold after 3000 ms for %s', (look) => {
    setLook(look)
    runInlineScript()
    expect(document.documentElement.dataset.opening).toBe('wait')

    vi.advanceTimersByTime(2999)
    expect(document.documentElement.dataset.opening).toBe('wait')

    vi.advanceTimersByTime(1)
    expect(document.documentElement.dataset.opening).toBeUndefined()
  })
})
