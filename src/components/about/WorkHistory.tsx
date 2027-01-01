import type { Experience } from '@app-types/portfolio'
import * as styles from '@components/about/about.css'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useExperience } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { block, blockIntro } from '@styles/layout.css'
import { formatMonth } from '@utils/dates'
import React from 'react'

interface JobProps {
  job: Experience
}

const Job: React.FC<JobProps> = ({ job }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const from = formatMonth(job.from, currentLanguage)
  const period = job.to
    ? t('about.work.period', { from, to: formatMonth(job.to, currentLanguage) })
    : t('about.work.since', { from })

  return (
    <article className={styles.entry}>
      <p className={styles.dates}>{period}</p>
      <div className={styles.job}>
        <h3>{job.company}</h3>
        <p className={styles.entryDetail}>{job.position}</p>
        <ul className={styles.summary}>
          {job.summary.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export const WorkHistory: React.FC = () => {
  const { t } = useTranslation()
  const experience = useExperience()

  return (
    <section className={block} aria-labelledby="career-heading">
      <h2 id="career-heading">{t('about.work.title')}</h2>
      <p className={blockIntro}>{t('about.work.intro')}</p>
      <div className={styles.entries}>
        {experience?.map((job) => (
          <Job key={job.id} job={job} />
        ))}
      </div>
    </section>
  )
}
