import type { Period } from '@app-types/portfolio'
import { AboutSection } from '@components/about/AboutSection'
import * as styles from '@components/about/sheet.css'
import { useEducation } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

const getYears = ({ from, to = from }: Period) => ({ from: from.slice(0, 4), to: to.slice(0, 4) })

export const EducationList: React.FC = () => {
  const { t } = useTranslation()
  const education = useEducation()

  return (
    <AboutSection number="05" title={t('about.education')}>
      {education?.map((entry) => {
        const years = getYears(entry)

        return (
          <div key={entry.id} className={styles.row}>
            <p className={styles.rowDetail}>
              {years.from === years.to ? years.from : t('about.work.period', years)}
            </p>
            <h3 className={styles.rowTitle}>{entry.degree}</h3>
          </div>
        )
      })}
    </AboutSection>
  )
}
