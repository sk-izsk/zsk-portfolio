import { rememberVisit, shouldPlayOpening, VISIT_KEY } from '@utils/openingGate'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import page from '../../index.html?raw'

const script = page.match(/<script>(.*?)<\/script>/s)![1]
const originalMatchMedia = window.matchMedia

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
  const valid: Options = { state: 'wait', look: 'paper', canAnimate: true, scrollTop: 0 }
  const cases: Array<[string, Options]> = [
    ['another state', { ...valid, state: 'play' }],
    ['no state', { ...valid, state: undefined }],
    ['Fabric', { ...valid, look: 'fabric' }],
    ['reduced motion', { ...valid, canAnimate: false }],
    ['scrolled down', { ...valid, scrollTop: 20 }],
  ]

  it('plays only for the waiting Paper opening at the top with motion allowed', () => {
    expect(shouldPlayOpening(valid)).toBe(true)
  })

  it.each(cases)('does not play for %s', (_, options) => {
    expect(shouldPlayOpening(options)).toBe(false)
  })
})

describe('rememberVisit', () => {
  it('writes the visit key', () => {
    rememberVisit()
    expect(localStorage.getItem(VISIT_KEY)).toBe('yes')
  })

  it('survives blocked storage', () => {
    vi.stubGlobal('localStorage', blockedStorage())

    expect(() => rememberVisit()).not.toThrow()
  })
})

describe('the inline opening hold', () => {
  it.each(['/', '/fr', '/fr/'])('holds on %s', (path) => {
    history.replaceState({}, '', path)
    runInlineScript()

    expect(document.documentElement.dataset.opening).toBe('wait')
  })

  it.each([
    ['about', '/about'],
    ['a hash', '/#about'],
    ['the chat query', '/?chat'],
    ['French with a hash', '/fr#about'],
  ])('does not hold on %s', (_, path) => {
    history.replaceState({}, '', path)
    runInlineScript()

    expect(document.documentElement.dataset.opening).toBeUndefined()
  })

  it('does not hold on Fabric', () => {
    localStorage.setItem('portfolio-look', 'fabric')
    runInlineScript()

    expect(document.documentElement.dataset.opening).toBeUndefined()
  })

  it('does not hold on a later visit', () => {
    localStorage.setItem(VISIT_KEY, 'yes')
    runInlineScript()

    expect(document.documentElement.dataset.opening).toBeUndefined()
  })

  it('does not hold with reduced motion', () => {
    setMotion(false)
    runInlineScript()

    expect(document.documentElement.dataset.opening).toBeUndefined()
  })

  it('does not hold when storage is blocked', () => {
    vi.stubGlobal('localStorage', blockedStorage())
    runInlineScript()

    expect(document.documentElement.dataset.opening).toBeUndefined()
  })

  it('releases the hold on a key press', () => {
    runInlineScript()
    expect(document.documentElement.dataset.opening).toBe('wait')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }))

    expect(document.documentElement.dataset.opening).toBeUndefined()
  })

  it('releases the hold after 1500 ms', () => {
    runInlineScript()
    expect(document.documentElement.dataset.opening).toBe('wait')

    vi.advanceTimersByTime(1499)
    expect(document.documentElement.dataset.opening).toBe('wait')

    vi.advanceTimersByTime(1)
    expect(document.documentElement.dataset.opening).toBeUndefined()
  })
})
