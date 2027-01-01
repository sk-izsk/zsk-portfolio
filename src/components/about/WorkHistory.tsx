import type { Experience } from '@app-types/portfolio'
import * as styles from '@components/about/about.css'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useExperience } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { countMonths, formatMonth } from '@utils/dates'
import { ChevronDown, ChevronUp } from 'lucide-react'
import React, { useState } from 'react'

interface JobProps {
  job: Experience
}

const Job: React.FC<JobProps> = ({ job }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const [expanded, setExpanded] = useState(false)
  const monthCount = countMonths(job)
  const from = formatMonth(job.from, currentLanguage)

  return (
    <article className={styles.jobCard}>
      <div className={styles.rulerBlock}>
        <span className={styles.rulerMeta}>{t('about.work.months', { count: monthCount })}</span>
        <div
          className={styles.months}
          role="img"
          aria-label={t('about.work.months', { count: monthCount })}
        >
          {Array.from({ length: monthCount }, (_, month) => (
            <span key={month} className={styles.month} />
          ))}
        </div>
      </div>

      <div className={styles.entryContent}>
        <div className={styles.entryHead}>
          <h3>{job.company}</h3>
          <span className={styles.entryPeriod}>
            {job.to
              ? t('about.work.period', { from, to: formatMonth(job.to, currentLanguage) })
              : t('about.work.since', { from })}
          </span>
        </div>
        <p className={styles.entryDetail}>{job.position}</p>
        <ul className={styles.summary}>
          {job.summary.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        {job.highlights.length > 0 ? (
          <>
            <button
              type="button"
              className={styles.highlightsToggle}
              aria-expanded={expanded}
              onClick={() => setExpanded((current) => !current)}
            >
              {expanded ? (
                <ChevronUp size={14} aria-hidden="true" />
              ) : (
                <ChevronDown size={14} aria-hidden="true" />
              )}
              <span>
                {t(expanded ? 'about.work.hideDetails' : 'about.work.showDetails', {
                  count: job.highlights.length,
                })}
              </span>
            </button>
            {expanded ? (
              <ul className={styles.highlightsList}>
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </>
        ) : null}
      </div>
    </article>
  )
}

export const WorkHistory: React.FC = () => {
  const { t } = useTranslation()
  const experience = useExperience()

  return (
    <section id="experience" className={styles.section} aria-labelledby="about-experience-heading">
      <div className={styles.sectionHeader}>
        <span className={styles.sectionEyebrow}>{t('about.sections.experience')}</span>
        <h2 id="about-experience-heading">{t('about.work.title')}</h2>
        <p className={styles.sectionIntro}>{t('about.work.intro')}</p>
      </div>
      <div className={styles.entries}>
        {experience?.map((job) => (
          <Job key={job.id} job={job} />
        ))}
      </div>
    </section>
  )
}
