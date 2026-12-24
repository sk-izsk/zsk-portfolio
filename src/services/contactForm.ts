import ky from 'ky'

export interface ContactMessage {
  name: string
  email: string
  message: string
  // Hidden from people. Only bots fill it in.
  website: string
}

/**
 * Sends a message through Netlify Forms. Netlify answers with its own thank-you page. If the
 * form is not set up, the site itself answers instead and looks like a success, so that counts
 * as a failure here.
 */
export const sendContactMessage = async (message: ContactMessage) => {
  const answer = await ky
    .post('/', { body: new URLSearchParams({ 'form-name': 'contact', ...message }), retry: 0 })
    .text()

  if (answer.includes('id="root"')) {
    throw new Error('Netlify did not take the form')
  }
}
