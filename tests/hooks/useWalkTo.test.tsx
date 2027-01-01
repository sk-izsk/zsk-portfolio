import { useWalkTo, walkToFrom } from '@hooks/useWalkTo'
import { type WalkRoom, useWalkStore } from '@stores/walkStore'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { AllProviders } from '@tests/helpers/AllProviders'
import { mockMotion } from '@tests/helpers/motion'
import type { MouseEvent } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'

const LocationProbe: React.FC = () => {
  const { pathname } = useLocation()

  return <p data-testid="path">{pathname}</p>
}

interface WalkLinkProps {
  to: string
  room: WalkRoom
  label: string
  onResult?: (event: MouseEvent<HTMLAnchorElement>) => void
}

const WalkLink: React.FC<WalkLinkProps> = ({ to, room, label, onResult }) => {
  const walkTo = useWalkTo()

  return (
    <Link
      to={to}
      onClick={(event) => {
        walkTo(event, { path: to, room, element: event.currentTarget })
        onResult?.(event)
      }}
    >
      {label}
    </Link>
  )
}

const renderLinks = (path = '/') =>
  render(
    <AllProviders path={path}>
      <WalkLink to="/about" room="about" label="About" />
      <WalkLink to="/" room="home" label="Home" />
      <Routes>
        <Route path="*" element={<LocationProbe />} />
      </Routes>
    </AllProviders>,
  )

afterEach(() => {
  useWalkStore.setState({ walk: null })
  vi.restoreAllMocks()
})

describe('useWalkTo', () => {
  it('lets a normal link navigate at once with reduced motion', () => {
    mockMotion(false)
    renderLinks('/')

    fireEvent.click(screen.getByRole('link', { name: 'About' }))

    expect(screen.getByTestId('path')).toHaveTextContent('/about')
    expect(useWalkStore.getState().walk).toBeNull()
  })

  it('starts a walk from the element and prevents the link', () => {
    mockMotion(true)
    let prevented = false
    render(
      <AllProviders>
        <WalkLink
          to="/about"
          room="about"
          label="About"
          onResult={(event) => {
            prevented = event.defaultPrevented
          }}
        />
        <Routes>
          <Route path="*" element={<LocationProbe />} />
        </Routes>
      </AllProviders>,
    )

    fireEvent.click(screen.getByRole('link', { name: 'About' }))

    expect(prevented).toBe(true)
    expect(screen.getByTestId('path')).toHaveTextContent('/')
    expect(useWalkStore.getState().walk).toMatchObject({
      path: '/about',
      room: 'about',
      from: { left: 0, top: 0, width: 0, height: 0 },
    })
  })

  it('leaves ctrl-click to the browser', () => {
    mockMotion(true)
    let preventedByWalk = true
    render(
      <AllProviders>
        <WalkLink
          to="/about"
          room="about"
          label="About"
          onResult={(event) => {
            preventedByWalk = event.defaultPrevented
            event.preventDefault()
          }}
        />
        <Routes>
          <Route path="*" element={<LocationProbe />} />
        </Routes>
      </AllProviders>,
    )

    fireEvent.click(screen.getByRole('link', { name: 'About' }), { ctrlKey: true })

    expect(preventedByWalk).toBe(false)
    expect(screen.getByTestId('path')).toHaveTextContent('/')
    expect(useWalkStore.getState().walk).toBeNull()
  })

  it('does nothing for the page we are on', () => {
    mockMotion(true)
    render(
      <AllProviders path="/about">
        <WalkLink to="/about" room="about" label="About" />
        <Routes>
          <Route path="*" element={<LocationProbe />} />
        </Routes>
      </AllProviders>,
    )

    fireEvent.click(screen.getByRole('link', { name: 'About' }))

    expect(screen.getByTestId('path')).toHaveTextContent('/about')
    expect(useWalkStore.getState().walk).toBeNull()
  })

  it('does nothing while another walk is running', () => {
    mockMotion(true)
    const running = {
      path: '/blog',
      room: 'blog' as const,
      from: { left: 0, top: 0, width: 10, height: 10 },
    }
    useWalkStore.setState({ walk: running })
    renderLinks('/')

    fireEvent.click(screen.getByRole('link', { name: 'About' }))

    expect(useWalkStore.getState().walk).toBe(running)
  })

  it('starts a walk without a click from a rect, unless motion is off', () => {
    mockMotion(true)
    render(<button type="button">Doorway</button>)
    const doorway = screen.getByRole('button', { name: 'Doorway' })
    vi.spyOn(doorway, 'getBoundingClientRect').mockReturnValue({
      left: 10,
      top: 20,
      width: 30,
      height: 40,
    } as DOMRect)

    act(() => {
      expect(walkToFrom('/about', 'about', doorway)).toBe(true)
    })

    expect(useWalkStore.getState().walk).toMatchObject({
      path: '/about',
      room: 'about',
      from: { left: 10, top: 20, width: 30, height: 40 },
    })

    useWalkStore.setState({ walk: null })
    mockMotion(false)

    act(() => {
      expect(walkToFrom('/about', 'about', doorway)).toBe(false)
    })
    expect(useWalkStore.getState().walk).toBeNull()
  })
})
