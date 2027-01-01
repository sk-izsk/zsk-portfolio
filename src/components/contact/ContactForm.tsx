import * as styles from '@components/contact/contact.css'
import { ContactField } from '@components/contact/ContactField'
import { useContactForm } from '@hooks/contact/useContactForm'
import { useIsVisible } from '@hooks/useIsVisible'
import { useContactInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { visuallyHidden } from '@styles/layout.css'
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
  const { errors, status, send, clearError } = useContactForm(formRef)
  const isSuccess = status === 'success'
  const isError = status === 'error'

  // On a phone the Ask AI button would sit on top of the bell.
  useEffect(() => {
    setIsButtonHidden(isVisible)

    return () => setIsButtonHidden(false)
  }, [isVisible, setIsButtonHidden])

  return (
    <form
      ref={formRef}
      className={cx(styles.intercom, status === 'pending' && styles.ringing)}
      data-state={status}
      aria-label={t('contact.form.label')}
      noValidate
      onSubmit={send}
      onInput={clearError}
    >
      <div className={styles.holes} aria-hidden="true" />
      <ContactField name="name" error={errors.name}>
        {(props) => <input {...props} autoComplete="name" maxLength={100} />}
      </ContactField>
      <ContactField name="email" error={errors.email}>
        {(props) => <input {...props} type="email" autoComplete="email" maxLength={254} />}
      </ContactField>
      <ContactField name="message" error={errors.message}>
        {(props) => <textarea {...props} rows={4} maxLength={5000} />}
      </ContactField>
      <input
        className={visuallyHidden}
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className={styles.action}>
        {isSuccess ? (
          <span className={styles.openDoor} aria-hidden="true" />
        ) : (
          <button className={styles.ring} type="submit" disabled={status === 'pending'}>
            <span className={cx(styles.lamp, isError && styles.refusedLamp)} aria-hidden="true" />
            <span>{t('contact.form.send')}</span>
          </button>
        )}
        <p role="status" className={cx(styles.status, status === 'pending' && visuallyHidden)}>
          {status === 'idle' ? '' : t(STATUS_TEXTS[status], { email })}
        </p>
      </div>
    </form>
  )
}
