import { FrameNav } from '@components/frame/FrameNav'
import { render, screen } from '@testing-library/react'
import { AllProviders } from '@tests/helpers/AllProviders'
import { describe, expect, it } from 'vitest'

const openNav = (path = '/about') =>
  render(
    <AllProviders path={path}>
      <FrameNav />
    </AllProviders>,
  )

describe('FrameNav', () => {
  it('marks the page in view', () => {
    openNav()

    expect(screen.getByRole('link', { name: /About/ })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: /Blog/ })).not.toHaveAttribute('aria-current')
  })

  it('links to every page and to the other language', () => {
    openNav()

    expect(screen.getByRole('link', { name: /Home/ })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: /Projects/ })).toHaveAttribute('href', '/projects')
    expect(screen.getByRole('link', { name: /Contact/ })).toHaveAttribute('href', '/contact')

    const language = screen.getByRole('link', { name: 'Français' })
    expect(language).toHaveAttribute('href', '/fr/about')
    expect(language).toHaveAttribute('hreflang', 'fr')
  })

  it('shows the sheet number of each page', () => {
    openNav('/')

    expect(screen.getByText('01')).toBeInTheDocument()
    expect(screen.getByText('05')).toBeInTheDocument()
  })
})
