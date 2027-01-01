import { EntryModal } from '@components/blocks/EntryModal'
import { render, screen, waitFor } from '@testing-library/react'
import { AllProviders } from '@tests/helpers/AllProviders'
import { mockMotion } from '@tests/helpers/motion'
import { portfolioData } from '@tests/helpers/portfolioData'
import type { ReactNode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

const entry = portfolioData.en.projects[0]

const rect = (left: number, top: number, width: number, height: number): DOMRect => ({
  x: left,
  y: top,
  left,
  top,
  width,
  height,
  right: left + width,
  bottom: top + height,
  toJSON: () => ({}),
})

const modal = (isOpen: boolean, onClose: () => void, onClosed: () => void): ReactNode => (
  <AllProviders path="/projects">
    <a href="/projects/one">Locker</a>
    <EntryModal entry={entry} isOpen={isOpen} onClose={onClose} onClosed={onClosed} />
  </AllProviders>
)

afterEach(() => {
  vi.restoreAllMocks()
})

describe('EntryModal', () => {
  it.each([false, true])('calls onClosed once when closing, motion %s', async (motion) => {
    mockMotion(motion)
    const onClose = vi.fn()
    const onClosed = vi.fn()
    const { rerender } = render(modal(false, onClose, onClosed))
    const opener = screen.getByRole('link', { name: 'Locker' })
    const dialog = document.querySelector('dialog')

    if (!dialog) {
      throw new Error('The entry dialog is missing.')
    }

    opener.focus()
    vi.spyOn(opener, 'getBoundingClientRect').mockReturnValue(rect(0, 0, 100, 80))
    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue(rect(200, 100, 1080, 760))

    rerender(modal(true, onClose, onClosed))

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(onClosed).not.toHaveBeenCalled()

    if (!motion) {
      expect(dialog.querySelector('[data-active]')).toBeNull()
    }

    rerender(modal(false, onClose, onClosed))
    rerender(modal(false, onClose, onClosed))

    if (motion) {
      expect(onClosed).not.toHaveBeenCalled()
    }

    await waitFor(() => expect(onClosed).toHaveBeenCalledTimes(1))
    expect(opener).toHaveFocus()
  })
})
