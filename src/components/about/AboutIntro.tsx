import { usePersonalInfo } from '@hooks/usePortfolioData'
import { Button } from '@components/common/button/Button'
import * as styles from '@components/about/about.css'
import { useTranslation } from '@localization/localize'
import { lead, links } from '@styles/layout.css'
import React from 'react'

export const AboutIntro: React.FC = () => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()

  if (!personalInfo) {
    return null
  }

  return (
    <>
      <p className={lead}>{personalInfo.intro}</p>
      {personalInfo.detailedBio ? (
        <details className={styles.biography}>
          <summary>{t('about.readMore')}</summary>
          <p>{personalInfo.detailedBio}</p>
        </details>
      ) : null}
      <div className={links}>
        <Button as="a" href={personalInfo.resume_link} target="_blank" rel="noopener">
          {t('about.resume')}
        </Button>
      </div>
    </>
  )
}
