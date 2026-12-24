import { usePersonalInfo } from '@hooks/usePortfolioData'
import { Button } from '@components/common/button/Button'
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
      <div className={links}>
        <Button as="a" href={personalInfo.resume_link} target="_blank" rel="noopener">
          {t('about.resume')}
        </Button>
      </div>
    </>
  )
}
