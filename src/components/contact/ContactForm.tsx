import { Button } from '@components/common/button/Button'
import * as styles from '@components/contact/contact.css'
import { useIsVisible } from '@hooks/useIsVisible'
import { useContactInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { sendContactMessage } from '@services/contactForm'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { block, columns, field, visuallyHidden } from '@styles/layout.css'
import { useMutation } from '@tanstack/react-query'
import { cx } from '@utils/cn'
import React, { useEffect, useRef } from 'react'

const STATUS_TEXTS = {
  pending: 'contact.form.status.sending',
  success: 'contact.form.status.sent',
  error: 'contact.form.status.failed',
} as const

export const ContactForm: React.FC = () => {
  const { t } = useTranslation()
  const email = useContactInfo()?.email
  const formRef = useRef<HTMLFormElement>(null)
  const isVisible = useIsVisible(formRef)
  const setIsButtonHidden = useAskAiWidgetStore((state) => state.setIsButtonHidden)
  const { mutate, status } = useMutation({
    mutationFn: sendContactMessage,
    onSuccess: () => formRef.current?.reset(),
  })

  // On a phone the Ask AI button would sit on top of the send button.
  useEffect(() => {
    setIsButtonHidden(isVisible)

    return () => setIsButtonHidden(false)
  }, [isVisible, setIsButtonHidden])

  const send = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const read = (name: string) => String(form.get(name) ?? '')

    mutate({
      name: read('name'),
      email: read('email'),
      message: read('message'),
      website: read('website'),
    })
  }

  return (
    <div className={cx(block, columns)}>
      <div>
        <h2>{t('contact.form.title')}</h2>
        <p className={styles.formIntro}>{t('contact.form.intro')}</p>
      </div>
      {/* The names must match the copy of this form in index.html. */}
      <form ref={formRef} className={styles.form} name="contact" onSubmit={send}>
        <label className={styles.label}>
          {t('contact.form.name')}
          <input className={field} name="name" autoComplete="name" required />
        </label>
        <label className={styles.label}>
          {t('contact.form.email')}
          <input className={field} type="email" name="email" autoComplete="email" required />
        </label>
        <label className={styles.label}>
          {t('contact.form.message')}
          <textarea className={field} name="message" rows={6} required />
        </label>
        <input
          className={visuallyHidden}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <div>
          <Button type="submit" disabled={status === 'pending'}>
            {t('contact.form.send')}
          </Button>
        </div>
        <p role="status">{status === 'idle' ? '' : t(STATUS_TEXTS[status], { email })}</p>
      </form>
    </div>
  )
}
