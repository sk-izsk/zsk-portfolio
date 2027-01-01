import { TopBar } from '@components/topBar/TopBar'
import { useThemeStore } from '@stores/themeStore'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AllProviders } from '@tests/helpers/AllProviders'
import { beforeEach, describe, expect, it } from 'vitest'

const openBar = (path = '/about') =>
  render(
    <AllProviders path={path}>
      <TopBar />
    </AllProviders>,
  )

describe('TopBar', () => {
  beforeEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.theme
    useThemeStore.setState({ mode: 'light' })
  })

  it('marks the active page with aria-current', () => {
    openBar('/about')

    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Blog' })).not.toHaveAttribute('aria-current')
  })

  it('toggles between light and dark theme from the header', async () => {
    openBar('/about')
    const toggle = screen.getByRole('button', { name: 'Switch to dark theme' })

    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await userEvent.click(toggle)
    expect(useThemeStore.getState().mode).toBe('dark')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('exposes navigation, theme toggle, language link, and resume inside the mobile menu', async () => {
    openBar('/about')
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
    const menu = within(screen.getByRole('dialog'))

    expect(menu.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects')
    expect(menu.getByRole('link', { name: 'Français' })).toHaveAttribute('href', '/fr/about')
    expect(menu.getByRole('link', { name: 'Open resume' })).toHaveAttribute(
      'href',
      '/Zeeshan-Resume.pdf',
    )

    await userEvent.click(menu.getByRole('button', { name: 'Switch to dark theme' }))
    expect(useThemeStore.getState().mode).toBe('dark')
  })
})
