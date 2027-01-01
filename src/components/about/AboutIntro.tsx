import * as styles from '@components/about/about.css'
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
    <p className={styles.intro}>
      {personalInfo.intro} {t('about.invite')}
    </p>
  )
}
