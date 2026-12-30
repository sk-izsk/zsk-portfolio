import { apiBaseUrl } from '@services/api'
import ky from 'ky'

interface AskAiCompletion {
  answer: string
  sources: string[]
  blocked: boolean
  remaining: number
  reset_in_seconds: number
  cached: boolean
  rate_limit_enabled?: boolean
  provider?: string
}

export type AskAiStreamEvent =
  | { type: 'start' }
  | { type: 'delta'; text: string }
  | ({ type: 'complete' } & AskAiCompletion)
  | {
      type: 'error'
      code: string
      remaining: number
      reset_in_seconds: number
      rate_limit_enabled?: boolean
    }

const parseEvent = (data: string): AskAiStreamEvent => {
  const value: unknown = JSON.parse(data)
  if (!value || typeof value !== 'object' || !('type' in value)) {
    throw new Error('Invalid stream event')
  }
  if (value.type === 'start') {
    return { type: 'start' }
  }
  if (value.type === 'delta' && 'text' in value && typeof value.text === 'string') {
    return { type: 'delta', text: value.text }
  }
  const record = value as Record<string, unknown>
  if (record.rate_limit_enabled !== undefined && typeof record.rate_limit_enabled !== 'boolean') {
    throw new Error('Invalid stream limit mode')
  }
  if (
    typeof record.remaining !== 'number' ||
    !Number.isFinite(record.remaining) ||
    typeof record.reset_in_seconds !== 'number' ||
    !Number.isFinite(record.reset_in_seconds)
  ) {
    throw new Error('Invalid stream usage')
  }
  if (value.type === 'error' && typeof record.code === 'string') {
    return {
      type: 'error',
      code: record.code,
      remaining: record.remaining,
      reset_in_seconds: record.reset_in_seconds,
      rate_limit_enabled: record.rate_limit_enabled,
    }
  }
  if (
    value.type === 'complete' &&
    typeof record.answer === 'string' &&
    record.answer.trim() &&
    Array.isArray(record.sources) &&
    record.sources.every((source) => typeof source === 'string') &&
    typeof record.blocked === 'boolean' &&
    typeof record.cached === 'boolean' &&
    (record.provider == null || typeof record.provider === 'string')
  ) {
    return value as AskAiStreamEvent
  }
  throw new Error('Invalid stream event')
}

export async function* readAskAiEvents(response: Response, touch = () => {}) {
  if (!response.body || !response.headers.get('content-type')?.includes('text/event-stream')) {
    throw new Error('Expected an event stream')
  }
  const reader = response.body.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let buffer = ''
  try {
    while (true) {
      const { value, done } = await reader.read()
      touch()
      buffer += done ? decoder.decode() : decoder.decode(value, { stream: true })
      buffer = buffer.replace(/\r\n/g, '\n')
      let boundary: number
      while ((boundary = buffer.indexOf('\n\n')) !== -1) {
        if (boundary > 131072) {
          throw new Error('Stream event too large')
        }
        const block = buffer.slice(0, boundary)
        buffer = buffer.slice(boundary + 2)
        const data = block
          .split('\n')
          .filter((line) => line.startsWith('data:'))
          .map((line) => line.slice(5).replace(/^ /, ''))
          .join('\n')
        if (!data) {
          continue
        }
        const event = parseEvent(data)
        yield event
        if (event.type === 'complete' || event.type === 'error') {
          return
        }
      }
      if (buffer.length > 131072) {
        throw new Error('Stream event too large')
      }
      if (done) {
        throw new Error('Stream ended without completion')
      }
    }
  } finally {
    await reader.cancel().catch(() => {})
    reader.releaseLock()
  }
}

export async function* askAiStreamApi(message: string, signal: AbortSignal) {
  const timeout = new AbortController()
  let timer = setTimeout(() => timeout.abort(), 60000)
  const touch = () => {
    clearTimeout(timer)
    // The API now buffers provider text until its final reply is validated.
    timer = setTimeout(() => timeout.abort(), 60000)
  }
  try {
    const response = await ky.post(`${apiBaseUrl}/chat/stream`, {
      json: { message },
      signal: AbortSignal.any([signal, timeout.signal]),
      timeout: false,
      retry: 0,
      headers: { Accept: 'text/event-stream' },
    })
    touch()
    yield* readAskAiEvents(response, touch)
  } catch (error) {
    if (timeout.signal.aborted && !signal.aborted) {
      throw new DOMException('Stream timed out', 'TimeoutError')
    }
    throw error
  } finally {
    clearTimeout(timer)
  }
}
