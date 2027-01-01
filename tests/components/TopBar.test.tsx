import { TopBar } from '@components/topBar/TopBar'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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

  it('has the pages and the language in the phone menu', async () => {
    openBar()
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
    const menu = within(screen.getByRole('dialog'))

    expect(menu.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects')
    expect(menu.getByRole('link', { name: 'Français' })).toHaveAttribute('href', '/fr/about')
  })
})
