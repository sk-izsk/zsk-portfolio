import { Button } from '@components/common/button/Button'
import * as styles from '@components/contact/contact.css'
import { useCopyText } from '@hooks/useCopyText'
import { useContactInfo, usePersonalInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { Calendar, Check, Copy, FileText } from 'lucide-react'
import React from 'react'

const CALL_URL = 'https://calendly.com/izsk/60min'
const SOCIALS = ['linkedin', 'github', 'blog', 'twitter', 'telegram', 'instagram'] as const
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

  if (!contact) {
    return null
  }

  return (
    <div className={styles.specCard}>
      <span className={styles.specEyebrow}>{t('contact.directTitle')}</span>

      {personalInfo ? (
        <span className={styles.availabilityLine}>
          {personalInfo.location.city}, {personalInfo.location.country} ·{' '}
          {t('contact.availability')}
        </span>
      ) : null}

      <a className={styles.mail} href={`mailto:${contact.email}`}>
        {contact.email}
      </a>

      <div className={styles.actionRow}>
        <Button type="button" variant="primary" onClick={() => void copy(contact.email)}>
          {status === 'copied' ? (
            <Check size={15} aria-hidden="true" />
          ) : (
            <Copy size={15} aria-hidden="true" />
          )}
          <span>{t(COPY_LABELS[status])}</span>
        </Button>

        <Button as="a" href={CALL_URL} target="_blank" rel="noopener" variant="secondary">
          <Calendar size={15} aria-hidden="true" />
          <span>{t('contact.call')}</span>
        </Button>

        {personalInfo ? (
          <Button
            as="a"
            href={personalInfo.resume_link}
            target="_blank"
            rel="noopener"
            variant="secondary"
          >
            <FileText size={15} aria-hidden="true" />
            <span>{t('contact.resume')}</span>
          </Button>
        ) : null}
      </div>

      <div className={styles.socialSection}>
        <span className={styles.socialLabel}>{t('contact.profiles')}</span>
        <div className={styles.socialGrid}>
          {SOCIALS.map((key) =>
            contact.social[key] ? (
              <a
                key={key}
                href={contact.social[key].url}
                target="_blank"
                rel="noopener me"
                className={styles.socialLink}
              >
                <span>{t(`common.links.${key}`)}</span>
                <span className={styles.socialHandle}>{contact.social[key].label}</span>
              </a>
            ) : null,
          )}
        </div>
      </div>
    </div>
  )
}
