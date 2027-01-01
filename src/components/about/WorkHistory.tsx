import type { Experience } from '@app-types/portfolio'
import * as styles from '@components/about/lift.css'
import { useLift } from '@hooks/about/useLift'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useExperience } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { countMonths, formatDuration, formatMonth } from '@utils/dates'
import React, { useRef } from 'react'

const sortNewestFirst = (jobs: Experience[]) =>
  [...jobs].sort((first, second) => second.from.localeCompare(first.from))

export const WorkHistory: React.FC = () => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const experience = useExperience()
  const floorsRef = useRef<HTMLDivElement>(null)
  const { isAtFloor, floorId } = useLift(floorsRef)

  if (!experience || experience.length === 0) {
    return null
  }

  const jobs = sortNewestFirst(experience)
  const activeJob = jobs.find((job) => job.id === floorId) ?? jobs[0]

  return (
    <div className={styles.ride}>
      <div className={styles.shaft}>
        <div className={styles.cab} data-open={isAtFloor ? 'true' : 'false'}>
          <span className={styles.sign} aria-hidden="true">
            {activeJob.from.slice(0, 4)}
          </span>
          <img className={styles.face} src="/images/zee-memoji.png" alt="" />
        </div>
      </div>
      <div ref={floorsRef} className={styles.floors}>
        {jobs.map((job) => {
          const from = formatMonth(job.from, currentLanguage)
          const period = job.to
            ? t('about.work.period', { from, to: formatMonth(job.to, currentLanguage) })
            : t('about.work.since', { from })
          const length = formatDuration(countMonths(job), currentLanguage)

          return (
            <section key={job.id} className={styles.floor} data-floor-id={job.id}>
              <span className={styles.marker} data-floor-marker={job.id} aria-hidden="true" />
              <p className={styles.when}>{t('about.work.periodWithLength', { period, length })}</p>
              <h2 className={styles.company}>{job.company}</h2>
              <p>{job.position}</p>
              <ul className={styles.summary}>
                {job.summary.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
