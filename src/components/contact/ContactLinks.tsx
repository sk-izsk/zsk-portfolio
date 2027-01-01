import { Button } from '@components/common/button/Button'
import * as styles from '@components/contact/contact.css'
import { useCopyText } from '@hooks/useCopyText'
import { useContactInfo, usePersonalInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

const COPY_LABELS = {
  idle: 'contact.copy',
  copied: 'contact.copied',
  failed: 'contact.copyFailed',
} as const

export const ContactLinks: React.FC = () => {
  const { t } = useTranslation()
  const contact = useContactInfo()
  const personalInfo = usePersonalInfo()
  const { status, copy } = useCopyText()

  if (!contact || !personalInfo) {
    return null
  }

  return (
    <div className={styles.ways}>
      <div className={styles.emailRow}>
        <a className={styles.mail} href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        <Button type="button" onClick={() => void copy(contact.email)}>
          {t(COPY_LABELS[status])}
        </Button>
      </div>
      <a href={contact.social.linkedin?.url} target="_blank" rel="noopener me">
        {t('common.links.linkedin')}
      </a>
      <a href={contact.social.github?.url} target="_blank" rel="noopener me">
        {t('common.links.github')}
      </a>
      <a href={contact.social.blog?.url} target="_blank" rel="noopener me">
        {t('common.links.blog')}
      </a>
      <a href={personalInfo.resume_link} target="_blank" rel="noopener">
        {t('contact.resume')}
      </a>
    </div>
  )
}
