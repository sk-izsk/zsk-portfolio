import * as styles from '@components/home/home.css'
import { useCopyText } from '@hooks/useCopyText'
import { useContactInfo, usePersonalInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { Check, Copy, FileText, Sparkles } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

const COPY_KEYS = {
  idle: 'home.contactPlate.copyEmail',
  copied: 'home.contactPlate.copied',
  failed: 'home.contactPlate.copyFailed',
} as const

export const HomeContactPlate: React.FC = () => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()
  const contact = useContactInfo()
  const openAskAi = useAskAiWidgetStore((state) => state.open)
  const { status, copy } = useCopyText()

  return (
    <section className={styles.contactSection} aria-labelledby="home-contact-heading">
      <div className={styles.contactPlate}>
        <div>
          <span className={styles.contactEyebrow}>{t('home.contactPlate.eyebrow')}</span>
          <h2 id="home-contact-heading" className={styles.contactTitle}>
            {t('home.contactPlate.title')}
          </h2>
          <p className={styles.contactBody}>{t('home.contactPlate.body')}</p>
        </div>

        <div className={styles.contactActions}>
          {personalInfo ? (
            <a
              href={personalInfo.resume_link}
              target="_blank"
              rel="noopener"
              className={styles.invertedPrimaryBtn}
            >
              <FileText size={15} aria-hidden="true" />
              <span>{t('home.contactPlate.resume')}</span>
            </a>
          ) : null}
          <Link to="/contact" className={styles.invertedSecondaryBtn}>
            {t('home.contactPlate.contact')}
          </Link>
          {contact ? (
            <button
              type="button"
              className={styles.invertedSecondaryBtn}
              onClick={() => void copy(contact.email)}
            >
              {status === 'copied' ? (
                <Check size={15} aria-hidden="true" />
              ) : (
                <Copy size={15} aria-hidden="true" />
              )}
              <span>{t(COPY_KEYS[status])}</span>
            </button>
          ) : null}
          <button type="button" className={styles.invertedSecondaryBtn} onClick={openAskAi}>
            <Sparkles size={15} aria-hidden="true" />
            <span>{t('home.contactPlate.askAi')}</span>
          </button>
        </div>
      </div>
    </section>
  )
}
