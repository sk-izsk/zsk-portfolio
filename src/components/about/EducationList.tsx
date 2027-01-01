import type { Period } from '@app-types/portfolio'
import * as styles from '@components/about/about.css'
import { useEducation } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

const getYears = ({ from, to = from }: Period) => ({ from: from.slice(0, 4), to: to.slice(0, 4) })

export const EducationList: React.FC = () => {
  const { t } = useTranslation()
  const education = useEducation()

  return (
    <section id="education" className={styles.section} aria-labelledby="about-education-heading">
      <div className={styles.sectionHeader}>
        <span className={styles.sectionEyebrow}>{t('about.sections.education')}</span>
        <h2 id="about-education-heading">{t('about.education')}</h2>
      </div>
      <div className={styles.entries}>
        {education?.map((entry) => {
          const years = getYears(entry)

          return (
            <div key={entry.id} className={styles.educationCard}>
              <p className={styles.entryPeriod}>
                {years.from === years.to ? years.from : t('about.work.period', years)}
              </p>
              <div>
                <h3>{entry.degree}</h3>
                {entry.description ? (
                  <p className={styles.educationDesc}>{entry.description}</p>
                ) : null}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
