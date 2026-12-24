import { sendContactMessage } from '@services/contactForm'
import ky from 'ky'
import { describe, expect, it, vi } from 'vitest'

vi.mock('ky', () => ({ default: { post: vi.fn() } }))

const message = { name: 'Ada', email: 'ada@example.com', message: 'Hello & hi', website: '' }
const answerWith = (text: string) =>
  vi.mocked(ky.post).mockReturnValue({ text: async () => text } as never)

describe('sendContactMessage', () => {
  it('sends every field with the name Netlify knows the form by', async () => {
    answerWith('<h1>Thank you!</h1>')
    await sendContactMessage(message)

    const [url, options] = vi.mocked(ky.post).mock.calls[0]
    expect(url).toBe('/')
    expect(Object.fromEntries(options?.body as URLSearchParams)).toEqual({
      'form-name': 'contact',
      ...message,
    })
  })

  it('fails when the site itself answers, because then nobody received the message', async () => {
    answerWith('<div id="root"></div>')
    await expect(sendContactMessage(message)).rejects.toThrow()
  })
})
