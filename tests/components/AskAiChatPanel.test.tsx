import { AskAiChatPanel } from '@components/askAi/AskAiChatPanel'
import { AllProviders } from '@tests/helpers/AllProviders'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

const props = {
  prompts: [],
  message: '',
  messages: [{ id: 'question', role: 'user' as const, text: 'React?' }],
  status: '',
  isSending: true,
  activeMessage: {
    id: 'active',
    role: 'assistant' as const,
    text: 'First words',
    sources: [],
    cached: false,
  },
  canRetry: false,
  onRetry: vi.fn(),
  onCancel: vi.fn(),
  isCheckingUsage: false,
  isLimitReached: false,
  resetInSeconds: 0,
  onMessageChange: vi.fn(),
  onSubmit: vi.fn(),
}

describe('streaming panel', () => {
  it('leaves the scroll position alone after the visitor scrolls up, until Jump to latest', () => {
    const { container, rerender } = render(<AskAiChatPanel {...props} />, { wrapper: AllProviders })
    const scroller = container.querySelector('[aria-busy]') as HTMLDivElement
    Object.defineProperties(scroller, {
      scrollHeight: { value: 2000, configurable: true },
      clientHeight: { value: 300 },
    })
    scroller.scrollTop = 500
    fireEvent.scroll(scroller)
    expect(screen.getByRole('button', { name: 'Jump to latest' })).toBeInTheDocument()
    Object.defineProperty(scroller, 'scrollHeight', { value: 2400 })
    rerender(
      <AskAiChatPanel
        {...props}
        activeMessage={{ ...props.activeMessage, text: 'More words arriving' }}
      />,
    )
    expect(scroller.scrollTop).toBe(500)
    fireEvent.click(screen.getByRole('button', { name: 'Jump to latest' }))
    expect(scroller.scrollTop).toBe(2400)
    expect(screen.queryByRole('button', { name: 'Jump to latest' })).not.toBeInTheDocument()
    rerender(
      <AskAiChatPanel
        {...props}
        activeMessage={{ ...props.activeMessage, text: 'Newest words' }}
      />,
    )
    expect(scroller.scrollTop).toBe(2400)
  })

  it('follows a new question even if the visitor was reading earlier messages', () => {
    const { container, rerender } = render(
      <AskAiChatPanel {...props} isSending={false} message="Next question" />,
      {
        wrapper: AllProviders,
      },
    )
    const scroller = container.querySelector('[aria-busy]') as HTMLDivElement
    Object.defineProperties(scroller, {
      scrollHeight: { value: 2000 },
      clientHeight: { value: 300 },
    })
    scroller.scrollTop = 200
    fireEvent.scroll(scroller)
    fireEvent.click(screen.getByRole('button', { name: 'Send' }))
    rerender(<AskAiChatPanel {...props} isSending />)
    expect(scroller.scrollTop).toBe(2000)
    expect(screen.queryByRole('button', { name: 'Jump to latest' })).not.toBeInTheDocument()
  })

  it('keeps Retry and the failure message inside the conversation', () => {
    const { container } = render(
      <AskAiChatPanel
        {...props}
        isSending={false}
        activeMessage={null}
        canRetry
        status="Connection failed"
      />,
      { wrapper: AllProviders },
    )
    const scroller = container.querySelector('[aria-busy]') as HTMLDivElement
    expect(scroller).toContainElement(screen.getByRole('button', { name: 'Retry' }))
    expect(scroller).toContainElement(screen.getByText('Connection failed'))
    expect(screen.getAllByText('Connection failed')).toHaveLength(1)
  })

  it('keeps Stop available even if the visitor has reached their limit', () => {
    render(<AskAiChatPanel {...props} isLimitReached />, { wrapper: AllProviders })
    const stop = screen.getByRole('button', { name: 'Stop' })
    expect(stop).toBeEnabled()
    fireEvent.click(stop)
    expect(props.onCancel).toHaveBeenCalledOnce()
  })

  it('does not collapse long active answers or announce every update as a live region', () => {
    const { container } = render(
      <AskAiChatPanel
        {...props}
        activeMessage={{ ...props.activeMessage, text: 'React '.repeat(200) }}
      />,
      { wrapper: AllProviders },
    )
    expect(screen.queryByRole('button', { name: 'Show more' })).not.toBeInTheDocument()
    expect(container.querySelector('[aria-busy]')).not.toHaveAttribute('aria-live')
  })
})
