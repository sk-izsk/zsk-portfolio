import { sendContactMessage } from '@services/contactForm'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@services/api', () => ({ apiBaseUrl: 'https://api.test' }))

const message = { name: 'Ada', email: 'ada@example.com', message: 'Hello & hi', website: '' }
const answerWith = (status: number) => {
  const received: { url: string; body: unknown }[] = []
  vi.stubGlobal('fetch', async (request: Request) => {
    received.push({ url: request.url, body: await request.json() })
    return new Response(null, { status })
  })
  return received
}

afterEach(() => vi.unstubAllGlobals())

describe('sendContactMessage', () => {
  it('sends every field to the API', async () => {
    const received = answerWith(204)
    await sendContactMessage(message)

    expect(received).toEqual([{ url: 'https://api.test/contact', body: message }])
  })

  it('fails when the API could not send it, so the form can say so', async () => {
    const received = answerWith(502)

    await expect(sendContactMessage(message)).rejects.toThrow()
    expect(received).toHaveLength(1)
  })
})
