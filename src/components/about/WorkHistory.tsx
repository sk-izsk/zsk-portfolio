import type { Experience } from '@app-types/portfolio'
import { AboutSection } from '@components/about/AboutSection'
import * as styles from '@components/about/sheet.css'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useExperience } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { countMonths, formatMonth } from '@utils/dates'
import React from 'react'

const Job: React.FC<{ job: Experience }> = ({ job }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const monthCount = countMonths(job)
  const from = formatMonth(job.from, currentLanguage)

  return (
    <div className={styles.row}>
      <div>
        <h3 className={styles.rowTitle}>{job.company}</h3>
        <p className={styles.rowDetail}>
          {job.position},{' '}
          {job.to
            ? t('about.work.period', { from, to: formatMonth(job.to, currentLanguage) })
            : t('about.work.since', { from })}
        </p>
      </div>
      <div className={styles.rowBody}>
        <div
          className={styles.months}
          role="img"
          aria-label={t('about.work.months', { count: monthCount })}
        >
          {Array.from({ length: monthCount }, (_, month) => (
            <span key={month} className={styles.month} />
          ))}
        </div>
        <ul className={styles.summary}>
          {job.summary.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export const WorkHistory: React.FC = () => {
  const { t } = useTranslation()
  const experience = useExperience()

  return (
    <AboutSection number="02" title={t('about.work.title')} intro={t('about.work.intro')}>
      {experience?.map((job) => (
        <Job key={job.id} job={job} />
      ))}
    </AboutSection>
  )
}
