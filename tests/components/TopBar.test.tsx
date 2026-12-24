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
  beforeEach(() => useThemeStore.setState(useThemeStore.getInitialState()))

  it('marks the page in view', () => {
    openBar()

    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Blog' })).not.toHaveAttribute('aria-current')
  })

  it('has the pages, the themes, their colours and the language in the phone menu', async () => {
    openBar()
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
    const menu = within(screen.getByRole('dialog'))

    expect(menu.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects')
    expect(menu.getByRole('link', { name: 'Français' })).toHaveAttribute('href', '/fr/about')

    await userEvent.click(menu.getByRole('button', { name: 'Marigold' }))
    expect(menu.getByRole('button', { name: 'Marigold' })).toHaveAttribute('aria-pressed', 'true')
    expect(menu.queryByRole('button', { name: 'Meadow' })).not.toBeInTheDocument()

    await userEvent.click(menu.getByRole('button', { name: 'Fabric' }))
    await userEvent.click(menu.getByRole('button', { name: 'Meadow' }))
    expect(useThemeStore.getState()).toMatchObject({
      look: 'fabric',
      colours: { paper: 'marigold', fabric: 'meadow' },
    })
  })
})
