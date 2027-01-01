import type { Period } from '@app-types/portfolio'
import * as styles from '@components/about/about.css'
import { useEducation } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { block } from '@styles/layout.css'
import React from 'react'

const getYears = ({ from, to = from }: Period) => ({ from: from.slice(0, 4), to: to.slice(0, 4) })

export const EducationList: React.FC = () => {
  const { t } = useTranslation()
  const education = useEducation()

  return (
    <div className={block}>
      <h2>{t('about.education')}</h2>
      <div className={styles.directory}>
        {education?.map((entry) => {
          const years = getYears(entry)

          return (
            <div key={entry.id} className={styles.directoryRow}>
              <h3 className={styles.directoryName}>{entry.degree}</h3>
              <div className={styles.educationDetail}>
                <p className={styles.educationPeriod}>
                  {years.from === years.to ? years.from : t('about.work.period', years)}
                </p>
                <p className={styles.directoryText}>{entry.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
