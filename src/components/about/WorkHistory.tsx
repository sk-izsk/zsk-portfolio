import type { Experience } from '@app-types/portfolio'
import * as styles from '@components/about/about.css'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useExperience } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { block, blockIntro } from '@styles/layout.css'
import { countMonths, formatMonth } from '@utils/dates'
import React from 'react'

interface JobProps {
  job: Experience
}

const Job: React.FC<JobProps> = ({ job }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const monthCount = countMonths(job)
  const from = formatMonth(job.from, currentLanguage)

  return (
    <div className={styles.entry}>
      <div
        className={styles.months}
        role="img"
        aria-label={t('about.work.months', { count: monthCount })}
      >
        {Array.from({ length: monthCount }, (_, month) => (
          <span key={month} className={styles.month} />
        ))}
      </div>
      <div>
        <h3>{job.company}</h3>
        <p className={styles.entryDetail}>
          {job.position},{' '}
          {job.to
            ? t('about.work.period', { from, to: formatMonth(job.to, currentLanguage) })
            : t('about.work.since', { from })}
        </p>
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
    <div className={block}>
      <h2>{t('about.work.title')}</h2>
      <p className={blockIntro}>{t('about.work.intro')}</p>
      <div className={styles.entries}>
        {experience?.map((job) => (
          <Job key={job.id} job={job} />
        ))}
      </div>
    </div>
  )
}
