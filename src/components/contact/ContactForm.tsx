import * as styles from '@components/contact/sheet.css'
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

  // On a phone the Ask AI button would sit on top of the send button.
  useEffect(() => {
    setIsButtonHidden(isVisible)

    return () => setIsButtonHidden(false)
  }, [isVisible, setIsButtonHidden])

  return (
    <div className={styles.slip}>
      <p className={styles.slipHead}>{t('contact.form.title')}</p>
      <div className={styles.slipBody}>
        <p className={styles.formIntro}>{t('contact.form.intro')}</p>
        {/* The browser's own messages are in its language, not in the one of the page. */}
        <form ref={formRef} className={styles.form} noValidate onSubmit={send} onInput={clearError}>
          <ContactField name="name" error={errors.name}>
            {(props) => <input {...props} autoComplete="name" maxLength={100} />}
          </ContactField>
          <ContactField name="email" error={errors.email}>
            {(props) => <input {...props} type="email" autoComplete="email" maxLength={254} />}
          </ContactField>
          <ContactField name="message" error={errors.message}>
            {(props) => <textarea {...props} rows={6} maxLength={5000} />}
          </ContactField>
          <input
            className={cx(visuallyHidden)}
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div>
            <button className={styles.send} type="submit" disabled={status === 'pending'}>
              {t('contact.form.send')}
            </button>
          </div>
          <p className={styles.status} role="status">
            {status === 'idle' ? '' : t(STATUS_TEXTS[status], { email })}
          </p>
        </form>
      </div>
    </div>
  )
}
