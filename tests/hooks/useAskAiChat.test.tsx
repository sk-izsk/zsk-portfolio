import { useAskAiChat } from '@hooks/askAi/useAskAiChat'
import { askAiStreamApi } from '@services/askAiStream'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@services/askAiStream', () => ({ askAiStreamApi: vi.fn() }))
const copy = {
  error: 'Failed',
  offline: 'Offline',
  rateLimited: 'Limited',
  connecting: 'Connecting',
  stopped: 'Stopped',
  timeout: 'Timeout',
  complete: 'Complete',
  resetLabel: (time: string) => time,
}
const reply = {
  type: 'complete' as const,
  answer: 'React answer',
  sources: ['skills'],
  blocked: false,
  cached: false,
  remaining: 2,
  reset_in_seconds: 10,
}
const setup = () => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return {
    client,
    ...renderHook(() => useAskAiChat(copy), {
      wrapper: ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={client}>{children}</QueryClientProvider>
      ),
    }),
  }
}
beforeEach(() => vi.mocked(askAiStreamApi).mockReset())

describe('streaming chat lifecycle', () => {
  it('commits the authoritative final text once and saves usage', async () => {
    vi.mocked(askAiStreamApi).mockImplementation(async function* () {
      yield { type: 'delta', text: 'React' }
      yield reply
    })
    const { result, client } = setup()
    await act(() => result.current.submitMessage('React?'))
    expect(result.current.messages.map((message) => message.text)).toEqual(['React?', reply.answer])
    expect(result.current.activeMessage).toBeNull()
    expect(result.current.isSending).toBe(false)
    expect(client.getQueryData(['ask-ai-usage'])).toMatchObject({ remaining: 2 })
  })

  it('shows an answer that arrives in one piece word by word', async () => {
    const matchMedia = vi
      .spyOn(window, 'matchMedia')
      .mockReturnValue({ matches: true } as MediaQueryList)
    const answer = 'He built the main web app at SwiftConnect with React and TypeScript.'
    vi.mocked(askAiStreamApi).mockImplementation(async function* () {
      yield { ...reply, answer }
    })
    const { result } = setup()
    let pending: Promise<void>
    await act(async () => {
      pending = result.current.submitMessage('React?')
    })
    await waitFor(() => expect(result.current.activeMessage?.text).toBe('He built'))
    expect(result.current.messages).toHaveLength(1)
    await act(async () => {
      result.current.cancel()
      await pending
    })
    expect(result.current.messages[1]).toMatchObject({ text: answer, sources: reply.sources })
    expect(result.current.messages[1]).not.toHaveProperty('incomplete')
    matchMedia.mockRestore()
  })

  it('preserves unlimited mode from usage when a legacy completion has no limit flag', async () => {
    vi.mocked(askAiStreamApi).mockImplementation(async function* () {
      yield reply
    })
    const { result, client } = setup()
    client.setQueryData(['ask-ai-usage'], {
      remaining: 0,
      reset_in_seconds: 0,
      allowed: true,
      rate_limit_enabled: false,
    })
    await act(() => result.current.submitMessage('React?'))
    expect(client.getQueryData(['ask-ai-usage'])).toMatchObject({
      allowed: true,
      rate_limit_enabled: false,
    })
  })

  it('keeps partial text on Stop, and retries the original question without duplicating it', async () => {
    vi.mocked(askAiStreamApi)
      .mockImplementationOnce(async function* (_message, signal) {
        yield { type: 'delta', text: 'Partial answer' }
        await new Promise((_resolve, reject) =>
          signal.addEventListener('abort', () => reject(new DOMException('stop', 'AbortError'))),
        )
      })
      .mockImplementationOnce(async function* () {
        yield reply
      })
    const { result } = setup()
    let pending: Promise<void>
    act(() => {
      pending = result.current.submitMessage('Original question')
    })
    await waitFor(() => expect(result.current.activeMessage?.text).toBe('Partial answer'))
    await act(async () => {
      result.current.cancel()
      await pending
    })
    expect(result.current.status).toBe('Stopped')
    expect(result.current.messages[1]).toMatchObject({ text: 'Partial answer', incomplete: true })
    await act(() => result.current.retry())
    expect(askAiStreamApi).toHaveBeenLastCalledWith('Original question', expect.any(AbortSignal))
    expect(result.current.messages.filter((message) => message.role === 'user')).toHaveLength(1)
  })

  it('prevents two submissions in the same render and aborts on unmount', async () => {
    let signal: AbortSignal | undefined
    vi.mocked(askAiStreamApi).mockImplementation(async function* (_message, requestSignal) {
      signal = requestSignal
      await new Promise((_resolve, reject) =>
        requestSignal.addEventListener('abort', () =>
          reject(new DOMException('stop', 'AbortError')),
        ),
      )
      yield reply
    })
    const { result, unmount } = setup()
    let pending: Promise<void>
    act(() => {
      pending = result.current.submitMessage('First')
      void result.current.submitMessage('Second')
    })
    expect(askAiStreamApi).toHaveBeenCalledOnce()
    unmount()
    expect(signal?.aborted).toBe(true)
    await pending!
  })

  it('preserves partial answers on failure and offers retry', async () => {
    vi.mocked(askAiStreamApi).mockImplementation(async function* () {
      yield { type: 'delta', text: 'Partial' }
      yield { type: 'error', code: 'stream_interrupted', remaining: 3, reset_in_seconds: 0 }
    })
    const { result } = setup()
    await act(() => result.current.submitMessage('Question'))
    expect(result.current.messages[1]).toMatchObject({ text: 'Partial', incomplete: true })
    expect(result.current.retryPrompt).toBe('Question')
    expect(result.current.status).toBe('Failed')
  })
})
