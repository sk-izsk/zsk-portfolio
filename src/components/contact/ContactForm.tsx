import { Button } from '@components/common/button/Button'
import * as styles from '@components/contact/contact.css'
import { ContactField } from '@components/contact/ContactField'
import { useContactForm } from '@hooks/contact/useContactForm'
import { useIsVisible } from '@hooks/useIsVisible'
import { useContactInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { visuallyHidden } from '@styles/layout.css'
import { Send } from 'lucide-react'
import React, { useEffect, useRef } from 'react'

const STATUS_TEXTS = {
  pending: 'contact.form.status.sending',
  success: 'contact.form.status.sent',
  error: 'contact.form.status.failed',
} as const

const BUTTON_TEXTS = {
  idle: 'contact.form.send',
  pending: 'contact.form.status.sending',
  success: 'contact.form.sent',
  error: 'contact.form.send',
} as const

export const ContactForm: React.FC = () => {
  const { t } = useTranslation()
  const email = useContactInfo()?.email
  const formRef = useRef<HTMLFormElement>(null)
  const isVisible = useIsVisible(formRef)
  const setIsButtonHidden = useAskAiWidgetStore((state) => state.setIsButtonHidden)
  const { errors, status, send, clearError } = useContactForm(formRef)

  // Avoid covering the submit button with the floating Ask AI button on small screens.
  useEffect(() => {
    setIsButtonHidden(isVisible)

    return () => setIsButtonHidden(false)
  }, [isVisible, setIsButtonHidden])

  return (
    <div className={styles.formCard}>
      <div className={styles.formHeader}>
        <h2>{t('contact.form.title')}</h2>
        <p className={styles.formIntro}>{t('contact.form.intro')}</p>
      </div>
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
          className={visuallyHidden}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <div>
          <Button type="submit" variant="primary" disabled={status === 'pending'}>
            <Send size={15} aria-hidden="true" />
            <span>{t(BUTTON_TEXTS[status])}</span>
          </Button>
        </div>
        <p role="status" className={status === 'pending' ? visuallyHidden : styles.statusText}>
          {status === 'idle' ? '' : t(STATUS_TEXTS[status], { email })}
        </p>
      </form>
    </div>
  )
}
