import * as emailStyles from '@components/about/fixes/emails.css'
import * as styles from '@components/about/fixes/fixes.css'
import { useTranslation } from '@localization/localize'
import { cx } from '@utils/cn'
import React, { useState } from 'react'

const EMAILS = ['ada@lovelcae.com', 'ada@analytcal.org']

interface EmailListProps {
  title: string
  isEditable?: boolean
}

const EmailList: React.FC<EmailListProps> = ({ title, isEditable }) => {
  const { t } = useTranslation()
  const [emails, setEmails] = useState(EMAILS)

  return (
    <div className={emailStyles.emails}>
      <p className={emailStyles.emailsTitle}>{title}</p>
      {emails.map((email) => (
        <div key={email} className={emailStyles.email}>
          {isEditable ? (
            <input
              className={emailStyles.emailText}
              type="email"
              defaultValue={email}
              aria-label={t('about.fixes.emails.email')}
            />
          ) : (
            <span className={emailStyles.emailText}>{email}</span>
          )}
          <button
            className={emailStyles.emailDelete}
            type="button"
            onClick={() => setEmails((current) => current.filter((other) => other !== email))}
          >
            {t('about.fixes.emails.delete')}
          </button>
        </div>
      ))}
    </div>
  )
}

export const EmailFix: React.FC = () => {
  const { t } = useTranslation()

  return (
    <div className={cx(styles.rig, styles.pair)}>
      <EmailList title={t('about.fixes.emails.before')} />
      <EmailList title={t('about.fixes.emails.after')} isEditable />
    </div>
  )
}
