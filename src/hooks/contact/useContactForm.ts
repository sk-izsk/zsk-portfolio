import { type ContactMessage, sendContactMessage } from '@services/contactForm'
import { useMutation } from '@tanstack/react-query'
import {
  CONTACT_FIELDS,
  type ContactErrors,
  findContactErrors,
  readEmailError,
} from '@utils/contactForm'
import { type RefObject, useState } from 'react'

const MIN_RING_MS = 700

// The bell rings at least once fully, so a fast answer still answers the visitor's press.
const sendWithMinimumWait = async (message: ContactMessage) => {
  const [result] = await Promise.allSettled([
    sendContactMessage(message),
    new Promise<void>((resolve) => window.setTimeout(resolve, MIN_RING_MS)),
  ])

  if (result.status === 'rejected') {
    throw result.reason
  }
}

export const useContactForm = (formRef: RefObject<HTMLFormElement | null>) => {
  const [errors, setErrors] = useState<ContactErrors>({})

  const showErrors = (found: ContactErrors) => {
    setErrors(found)
    const first = CONTACT_FIELDS.find((field) => found[field])

    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    }

    return Boolean(first)
  }

  const { mutate, reset, status } = useMutation({
    mutationFn: sendWithMinimumWait,
    onSuccess: () => formRef.current?.reset(),
    onError: (error) => {
      const email = readEmailError(error)

      if (email) {
        reset()
        showErrors({ email })
      }
    },
  })

  return {
    errors,
    status,
    send: (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const form = new FormData(event.currentTarget)
      const read = (name: string) => String(form.get(name) ?? '').trim()
      const message = {
        name: read('name'),
        email: read('email'),
        message: read('message'),
        website: read('website'),
      }

      reset()

      if (!showErrors(findContactErrors(message))) {
        mutate(message)
      }
    },
    clearError: (event: React.FormEvent<HTMLFormElement>) => {
      const { name } = event.target as HTMLInputElement

      // A new message brings the send button back.
      if (status === 'success') {
        reset()
      }

      setErrors((current) => ({ ...current, [name]: undefined }))
    },
  }
}
