import { Button } from '@components/common/button/Button'
import { progressButton } from '@components/common/button/progressButton.css'
import * as styles from '@components/contact/contact.css'
import { ContactField } from '@components/contact/ContactField'
import { useContactForm } from '@hooks/contact/useContactForm'
import { useIsVisible } from '@hooks/useIsVisible'
import { useContactInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { block, visuallyHidden } from '@styles/layout.css'
import { cx } from '@utils/cn'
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
const BUTTON_STATES = { idle: undefined, pending: 'busy', success: 'done', error: undefined }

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
    <div className={cx(block, styles.formBlock)}>
      <div>
        <h2 className={styles.formTitle}>{t('contact.form.title')}</h2>
        <p className={styles.formIntro}>{t('contact.form.intro')}</p>
      </div>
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
          className={visuallyHidden}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <div>
          <Button
            className={progressButton}
            type="submit"
            data-state={BUTTON_STATES[status]}
            disabled={status === 'pending'}
          >
            {t(BUTTON_TEXTS[status])}
          </Button>
        </div>
        {/* The button itself says that it is sending. */}
        <p role="status" className={status === 'pending' ? visuallyHidden : undefined}>
          {status === 'idle' ? '' : t(STATUS_TEXTS[status], { email })}
        </p>
      </form>
    </div>
  )
}
