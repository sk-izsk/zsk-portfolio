import { apiBaseUrl } from '@services/api'
import ky from 'ky'

export interface ContactMessage {
  name: string
  email: string
  message: string
  // Hidden from people. Only bots fill it in.
  website: string
}

/** The API emails the message. The long timeout is for a server that has to wake up first. */
export const sendContactMessage = async (message: ContactMessage) => {
  await ky.post(`${apiBaseUrl}/contact`, { json: message, retry: 0, timeout: 60000 })
}
