import { TopBar } from '@components/topBar/TopBar'
import { render, screen } from '@testing-library/react'
import { AllProviders } from '@tests/helpers/AllProviders'
import { describe, expect, it } from 'vitest'

const openBar = (path = '/about') =>
  render(
    <AllProviders path={path}>
      <TopBar />
    </AllProviders>,
  )

describe('TopBar', () => {
  it('marks the page in view', () => {
    openBar()

    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Blog' })).not.toHaveAttribute('aria-current')
  })

  it('keeps navigation, language switching, and the resume link available', () => {
    openBar()
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects')
    expect(screen.getByRole('link', { name: 'Français' })).toHaveAttribute('href', '/fr/about')
    expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute(
      'href',
      '/Zeeshan-Resume.pdf',
    )
  })
})
