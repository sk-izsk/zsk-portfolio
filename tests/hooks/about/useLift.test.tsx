import { useLift } from '@hooks/about/useLift'
import { act, render, screen } from '@testing-library/react'
import React, { useRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

class FakeIntersectionObserver implements IntersectionObserver {
  static instances: FakeIntersectionObserver[] = []
  readonly root: Element | Document | null = null
  readonly rootMargin: string
  readonly scrollMargin = ''
  readonly thresholds: readonly number[] = []
  private readonly callback: IntersectionObserverCallback

  constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
    this.callback = callback
    this.rootMargin = options?.rootMargin ?? ''
    FakeIntersectionObserver.instances.push(this)
  }

  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return []
  }

  trigger(entries: Array<[Element, boolean]>) {
    const fullEntries = entries.map(
      ([target, isIntersecting]) => ({ target, isIntersecting }) as IntersectionObserverEntry,
    )
    this.callback(fullEntries, this)
  }
}

const LiftProbe: React.FC = () => {
  const floorsRef = useRef<HTMLDivElement>(null)
  const { isAtFloor, floorId } = useLift(floorsRef)

  return (
    <div ref={floorsRef}>
      <span data-floor-marker="1" />
      <span data-floor-marker="2" />
      <p>{`${isAtFloor}:${floorId}`}</p>
    </div>
  )
}

const enableMotion = () => {
  window.matchMedia = (query: string) =>
    ({
      matches: query === '(prefers-reduced-motion: no-preference)',
      media: query,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}

afterEach(() => {
  vi.unstubAllGlobals()
  FakeIntersectionObserver.instances = []
})

describe('useLift', () => {
  it('says which floor the lift stands at inside the middle band', () => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    render(<LiftProbe />)
    const [first, second] = Array.from(document.querySelectorAll('[data-floor-marker]'))
    const observer = FakeIntersectionObserver.instances[0]

    expect(observer.rootMargin).toBe('-30% 0px -30% 0px')
    expect(screen.getByText('true:null')).toBeInTheDocument()

    act(() => observer.trigger([[first, true]]))

    expect(screen.getByText('true:1')).toBeInTheDocument()

    act(() =>
      observer.trigger([
        [first, false],
        [second, true],
      ]),
    )

    expect(screen.getByText('true:2')).toBeInTheDocument()

    act(() => observer.trigger([[second, false]]))
    expect(screen.getByText('true:null')).toBeInTheDocument()
  })

  it('closes between floors when motion is allowed', () => {
    enableMotion()
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
    render(<LiftProbe />)
    const [first] = Array.from(document.querySelectorAll('[data-floor-marker]'))
    const observer = FakeIntersectionObserver.instances[0]

    act(() => observer.trigger([[first, true]]))
    expect(screen.getByText('true:1')).toBeInTheDocument()

    act(() => observer.trigger([[first, false]]))
    expect(screen.getByText('false:null')).toBeInTheDocument()
  })
})
