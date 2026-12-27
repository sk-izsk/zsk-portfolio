import * as styles from '@components/about/sheet.css'
import { usePersonalInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

export const AboutIntro: React.FC = () => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()

  if (!personalInfo) {
    return null
  }

  return (
    <>
      <p className={styles.leadText}>{personalInfo.intro}</p>
      <a className={styles.resume} href={personalInfo.resume_link} target="_blank" rel="noopener">
        {t('about.resume')}
      </a>
    </>
  )
}
