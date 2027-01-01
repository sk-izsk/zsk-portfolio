import { useWalkTo } from '@hooks/useWalkTo'
import { preloadScreen } from '@routes/lazyScreens'
import { type WalkRoom, useWalkStore } from '@stores/walkStore'
import { WalkThrough } from '@components/walk/WalkThrough'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { AllProviders } from '@tests/helpers/AllProviders'
import { mockMotion } from '@tests/helpers/motion'
import React, { type MouseEventHandler } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@routes/lazyScreens', () => ({ preloadScreen: vi.fn() }))

interface WalkLinkProps {
  to: string
  room: WalkRoom
  label: string
}

const WalkLink: React.FC<WalkLinkProps> = ({ to, room, label }) => {
  const walkTo = useWalkTo()
  const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    walkTo(event, { path: to, room, element: event.currentTarget })
  }

  return (
    <Link to={to} onClick={handleClick}>
      {label}
    </Link>
  )
}

const Pages: React.FC = () => {
  const { pathname } = useLocation()

  return (
    <>
      <nav>
        <WalkLink to="/about" room="about" label="About" />
        <WalkLink to="/blog" room="blog" label="Blog" />
      </nav>
      <main id="main-content">
        <Routes>
          <Route path="/" element={<section data-page="home">Home page</section>} />
          <Route path="/about" element={<section data-page="about">About page</section>} />
          <Route path="/blog" element={<section data-page="blog">Blog page</section>} />
        </Routes>
      </main>
      <output data-testid="path">{pathname}</output>
      <WalkThrough />
    </>
  )
}

const renderPages = (path = '/') =>
  render(
    <AllProviders path={path}>
      <Pages />
    </AllProviders>,
  )

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
  useWalkStore.setState({ walk: null })
})

describe('WalkThrough', () => {
  it('navigates at once with reduced motion and shows no panel', () => {
    mockMotion(false)
    renderPages('/')

    fireEvent.click(screen.getByRole('link', { name: 'About' }))

    expect(screen.getByTestId('path')).toHaveTextContent('/about')
    expect(screen.getByText('About page')).toBeInTheDocument()
    expect(document.querySelector('[data-walk-panel]')).toBeNull()
    expect(useWalkStore.getState().walk).toBeNull()
    expect(preloadScreen).not.toHaveBeenCalled()
  })

  it('grows the panel, navigates, reveals the page and finishes', async () => {
    vi.useFakeTimers()
    mockMotion(true)
    const animate = vi.spyOn(Element.prototype, 'animate')
    renderPages('/')

    fireEvent.click(screen.getByRole('link', { name: 'About' }))

    expect(document.querySelector('[data-walk-panel]')).toBeInTheDocument()
    expect(screen.getByTestId('path')).toHaveTextContent('/')
    expect(preloadScreen).toHaveBeenCalledWith('/about')
    expect(animate).toHaveBeenNthCalledWith(
      1,
      [
        {
          transform: `translate(0px, 0px) scale(${0 / Math.max(window.innerWidth, 1)}, ${0 / Math.max(window.innerHeight, 1)})`,
        },
        { transform: 'none' },
      ],
      { duration: 520, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'both' },
    )

    await act(async () => {
      vi.advanceTimersByTime(520)
    })

    expect(screen.getByTestId('path')).toHaveTextContent('/about')
    expect(screen.getByText('About page')).toBeInTheDocument()
    expect(document.querySelector('[data-walk-panel]')).toBeNull()
    expect(animate).toHaveBeenNthCalledWith(
      2,
      [
        { transform: 'scale(.965)', opacity: 0 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' },
    )

    await act(async () => {
      vi.advanceTimersByTime(380)
    })

    expect(useWalkStore.getState().walk).toBeNull()
  })

  it('waits for a big door to open before growing the panel', async () => {
    vi.useFakeTimers()
    mockMotion(true)
    const animate = vi.spyOn(Element.prototype, 'animate')
    render(
      <AllProviders>
        <main id="main-content">
          <button
            type="button"
            data-door-leaf=""
            onClick={() => {
              useWalkStore.getState().start({
                path: '/about',
                room: 'about',
                from: { left: 5, top: 6, width: 70, height: 90 },
                fromDoor: true,
              })
            }}
          >
            Door
          </button>
        </main>
        <WalkThrough />
      </AllProviders>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Door' }))
    expect(animate).not.toHaveBeenCalled()
    expect(document.querySelector('[data-walk-panel]')).toBeInTheDocument()

    await act(async () => {
      vi.advanceTimersByTime(330)
    })

    expect(animate).toHaveBeenCalledTimes(1)
  })

  it('cancels the panel when another page is visited during a walk', () => {
    vi.useFakeTimers()
    mockMotion(true)
    renderPages('/')

    fireEvent.click(screen.getByRole('link', { name: 'About' }))
    expect(document.querySelector('[data-walk-panel]')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: 'Blog' }))

    expect(screen.getByTestId('path')).toHaveTextContent('/blog')
    expect(document.querySelector('[data-walk-panel]')).toBeNull()
    expect(useWalkStore.getState().walk).toBeNull()
  })

  it('finishes and removes the panel on unmount', () => {
    vi.useFakeTimers()
    mockMotion(true)
    const { unmount } = renderPages('/')

    fireEvent.click(screen.getByRole('link', { name: 'About' }))
    expect(document.querySelector('[data-walk-panel]')).toBeInTheDocument()

    unmount()

    expect(document.querySelector('[data-walk-panel]')).toBeNull()
    expect(useWalkStore.getState().walk).toBeNull()
  })

  it('cleans up after the safety timeout when a page never arrives', async () => {
    vi.useFakeTimers()
    mockMotion(true)
    render(
      <AllProviders>
        <main id="main-content" />
        <WalkThrough />
      </AllProviders>,
    )

    act(() => {
      useWalkStore.getState().start({
        path: '/about',
        room: 'about',
        from: { left: 0, top: 0, width: 10, height: 10 },
      })
    })
    expect(document.querySelector('[data-walk-panel]')).toBeInTheDocument()

    await act(async () => {
      vi.advanceTimersByTime(2500)
    })

    expect(document.querySelector('[data-walk-panel]')).toBeNull()
    expect(useWalkStore.getState().walk).toBeNull()
  })
})
