import { LanguageLink } from '@components/topBar/LanguageLink'
import * as styles from '@components/topBar/topBar.css'
import { TopBarNav } from '@components/topBar/TopBarNav'
import { usePersonalInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'
import { Link } from 'react-router'

export const TopBar: React.FC = () => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()

  return (
    <header className={styles.bar}>
      <Link to="/" className={styles.brand} aria-label={t('topBar.homeLink')}>
        <svg className={styles.mark} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 2h20v20H2z" fill="currentColor" />
          <path d="M7 18V9h3v9zm0-11V5h3v2zm5 11V6h5v3h-2v9z" fill="#f8f7f2" />
          <path d="M17 2h5v5h-5z" fill="#e1ff55" />
        </svg>
        <span>izsk.dev</span>
      </Link>
      <TopBarNav className={styles.nav} linkClassName={styles.navLink} hasHome />
      <div className={styles.controls}>
        <LanguageLink className={styles.language} />
        {personalInfo ? (
          <a
            className={styles.resume}
            href={personalInfo.resume_link}
            target="_blank"
            rel="noreferrer"
          >
            {t('topBar.resume')}{' '}
            <span className={styles.resumeArrow} aria-hidden="true">
              ↗
            </span>
          </a>
        ) : null}
      </div>
    </header>
  )
}
