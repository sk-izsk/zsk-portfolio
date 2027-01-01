import { Door } from '@components/door/Door'
import { render, screen } from '@testing-library/react'
import { AllProviders } from '@tests/helpers/AllProviders'
import { describe, expect, it } from 'vitest'

describe('Door', () => {
  it('links to its room with its title and state', () => {
    render(
      <AllProviders>
        <Door
          to="/projects"
          room="projects"
          title="Projects"
          note="Things I built"
          state="ajar"
          hasReader
        />
      </AllProviders>,
    )

    const link = screen.getByRole('link', { name: /Projects/ })
    expect(link).toHaveAttribute('href', '/projects')
    expect(link).toHaveAttribute('data-state', 'ajar')
    expect(link).toHaveTextContent('Projects')
    expect(link).toHaveTextContent('Things I built')
    expect(link.querySelectorAll('[aria-hidden="true"]')).toHaveLength(2)
  })

  it('starts closed without a reader', () => {
    render(
      <AllProviders>
        <Door to="/about" room="about" title="About" />
      </AllProviders>,
    )

    const link = screen.getByRole('link', { name: 'About' })
    expect(link).toHaveAttribute('data-state', 'closed')
    expect(link.querySelectorAll('[aria-hidden="true"]')).toHaveLength(1)
  })
})
