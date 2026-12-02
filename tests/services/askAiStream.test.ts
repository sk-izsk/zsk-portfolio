import { askAiStreamApi, readAskAiEvents } from '@services/askAiStream'
import ky from 'ky'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('ky', () => ({ default: { post: vi.fn() } }))

const complete = {
  type: 'complete',
  answer: 'Café 😀',
  sources: ['skills'],
  blocked: false,
  cached: false,
  remaining: 2,
  reset_in_seconds: 20,
}
const frame = (value: unknown) => `data: ${JSON.stringify(value)}\n\n`
const responseFrom = (chunks: Uint8Array[]) =>
  new Response(
    new ReadableStream({
      start(controller) {
        for (const chunk of chunks) {
          controller.enqueue(chunk)
        }
        controller.close()
      },
    }),
    { headers: { 'Content-Type': 'text/event-stream' } },
  )
const collect = async (response: Response) => {
  const events = []
  for await (const event of readAskAiEvents(response)) {
    events.push(event)
  }
  return events
}

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('Ask AI event reader', () => {
  it('decodes UTF-8 and events split at every byte position', async () => {
    const events = [{ type: 'start' }, { type: 'delta', text: 'Café 😀' }, complete]
    const bytes = new TextEncoder().encode(events.map(frame).join(''))
    for (let index = 1; index < bytes.length; index++) {
      expect(await collect(responseFrom([bytes.slice(0, index), bytes.slice(index)]))).toEqual(
        events,
      )
    }
  })

  it('handles CRLF split across chunks, comments, and multiline data', async () => {
    const text =
      ': heartbeat\r\n\r\ndata: {"type":\r\ndata: "start"}\r\n\r\n' +
      frame(complete).replace(/\n/g, '\r\n')
    const bytes = new TextEncoder().encode(text)
    expect(
      await collect(responseFrom(Array.from(bytes, (byte) => new Uint8Array([byte])))),
    ).toEqual([{ type: 'start' }, complete])
  })

  it('requires completion and rejects malformed or empty replies', async () => {
    for (const text of [
      frame({ type: 'delta', text: 'partial' }),
      'data: nope\n\n',
      frame({ ...complete, sources: [12] }),
      frame({ ...complete, answer: '' }),
    ]) {
      await expect(collect(responseFrom([new TextEncoder().encode(text)]))).rejects.toThrow()
    }
  })

  it('passes structured stream errors to the caller', async () => {
    const error = { type: 'error', code: 'stream_interrupted', remaining: 3, reset_in_seconds: 0 }
    expect(await collect(responseFrom([new TextEncoder().encode(frame(error))]))).toEqual([error])
  })

  it('rejects non-stream responses', async () => {
    await expect(collect(new Response('{}'))).rejects.toThrow('Expected an event stream')
  })

  it('cancels the reader when the consumer leaves early', async () => {
    const cancel = vi.fn()
    const response = new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(frame({ type: 'start' })))
        },
        cancel,
      }),
      { headers: { 'Content-Type': 'text/event-stream' } },
    )
    for await (const _event of readAskAiEvents(response)) {
      break
    }
    expect(cancel).toHaveBeenCalledOnce()
  })
})

describe('stream request', () => {
  it('distinguishes an idle timeout from user cancellation', async () => {
    vi.useFakeTimers()
    vi.mocked(ky.post).mockImplementation(
      (_url, options) =>
        new Promise((_resolve, reject) => {
          options?.signal?.addEventListener('abort', () =>
            reject(new DOMException('aborted', 'AbortError')),
          )
        }) as never,
    )
    const controller = new AbortController()
    const stream = askAiStreamApi('React?', controller.signal)
    const result = stream.next()
    const assertion = expect(result).rejects.toMatchObject({ name: 'TimeoutError' })
    await vi.advanceTimersByTimeAsync(60000)
    await assertion
    expect(vi.getTimerCount()).toBe(0)
  })
})
