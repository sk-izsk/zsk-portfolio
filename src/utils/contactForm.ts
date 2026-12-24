import type { ContactMessage } from '@services/contactForm'
import { isHTTPError } from 'ky'

export const CONTACT_FIELDS = ['name', 'email', 'message'] as const

export type ContactField = (typeof CONTACT_FIELDS)[number]
export type ContactError = 'name' | 'email' | 'message' | 'emailTemporary' | 'emailUnknown'
export type ContactErrors = Partial<Record<ContactField, ContactError>>

// The API checks the same rules again in app/schemas.py, because anyone can skip this form.
const HAS_TEXT = /[\p{L}\p{N}]/u
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/

export const findContactErrors = ({ name, email, message }: ContactMessage): ContactErrors => ({
  ...(HAS_TEXT.test(name) ? {} : { name: 'name' }),
  ...(EMAIL.test(email) ? {} : { email: 'email' }),
  ...(HAS_TEXT.test(message) ? {} : { message: 'message' }),
})

/** What the API found wrong with the address, if that is why it refused the message. */
export const readEmailError = (error: unknown): ContactError | undefined => {
  if (!isHTTPError(error)) {
    return undefined
  }

  const code = (error.data as { detail?: { code?: string } } | undefined)?.detail?.code

  return code === 'email_temporary'
    ? 'emailTemporary'
    : code === 'email_unknown'
      ? 'emailUnknown'
      : undefined
}
