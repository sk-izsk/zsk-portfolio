import { TopBar } from '@components/topBar/TopBar'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AllProviders } from '@tests/helpers/AllProviders'
import { portfolioData } from '@tests/helpers/portfolioData'
import { afterEach, describe, expect, it } from 'vitest'

const openBar = (path = '/about') =>
  render(
    <AllProviders path={path}>
      <TopBar />
    </AllProviders>,
  )

afterEach(() => {
  useAskAiWidgetStore.setState({ isOpen: false })
})

describe('TopBar', () => {
  it('lists the four pages in order and marks the page in view', () => {
    openBar()
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const links = within(nav).getAllByRole('link')

    expect(links.map((link) => link.textContent)).toEqual(['Projects', 'About', 'Blog', 'Contact'])
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/projects',
      '/about',
      '/blog',
      '/contact',
    ])
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Blog' })).not.toHaveAttribute('aria-current')
  })

  it('links the resume in a new tab', () => {
    openBar()

    const resume = screen.getByRole('link', { name: 'Resume' })
    expect(resume).toHaveAttribute('href', portfolioData.en.personalInfo.resume_link)
    expect(resume).toHaveAttribute('target', '_blank')
  })

  it('opens the phone menu with the four doors, home and resume', async () => {
    openBar()
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }))
    const menu = within(screen.getByRole('dialog'))

    const links = menu.getAllByRole('link')
    expect(links.slice(0, 4).map((link) => link.getAttribute('href'))).toEqual([
      '/projects',
      '/about',
      '/blog',
      '/contact',
    ])
    expect(menu.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(menu.getByRole('link', { name: 'Resume' })).toHaveAttribute(
      'href',
      portfolioData.en.personalInfo.resume_link,
    )
  })

  it('closes the menu with Escape and gives focus back to its button', async () => {
    openBar()
    const button = screen.getByRole('button', { name: 'Menu' })

    await userEvent.click(button)
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(button).toHaveFocus()
  })

  it('opens Ask AI from the bar', async () => {
    openBar()
    const button = screen.getByRole('button', { name: 'Ask AI' })

    await userEvent.click(button)

    expect(useAskAiWidgetStore.getState().isOpen).toBe(true)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(button).toHaveAttribute('aria-controls', 'ask-ai-panel')
  })
})
