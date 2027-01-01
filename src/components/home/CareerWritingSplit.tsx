import * as styles from '@components/home/home.css'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useBlogKinds, useBlogPosts, useExperience } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { kindBadge, kindBadgeBase } from '@styles/layout.css'
import { cx } from '@utils/cn'
import { countMonths, formatMonth } from '@utils/dates'
import { getKindColour } from '@utils/projects'
import { ArrowRight } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

export const CareerWritingSplit: React.FC = () => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const experience = useExperience() ?? []
  const posts = useBlogPosts() ?? []
  const blogKinds = useBlogKinds() ?? []
  const maxMonths = Math.max(1, ...experience.map(countMonths))
  const latestPosts = posts.slice(0, 4)

  return (
    <section className={styles.homeBlock} aria-label={t('home.career.title')}>
      <div className={styles.splitGrid}>
        <div>
          <div className={styles.sectionHead}>
            <div className={styles.sectionTitleGroup}>
              <span className={styles.sectionEyebrow}>{t('home.career.eyebrow')}</span>
              <h2>{t('home.career.title')}</h2>
            </div>
            <Link to="/about" className={styles.sectionLink}>
              <span>{t('home.career.fullHistory')}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.timelineList}>
            {experience.map((job) => {
              const months = countMonths(job)
              const widthPct = Math.max(6, Math.round((months / maxMonths) * 100))
              const from = formatMonth(job.from, currentLanguage)
              const range = job.to
                ? t('home.career.period', { from, to: formatMonth(job.to, currentLanguage) })
                : t('home.career.since', { from })

              return (
                <div key={job.id} className={styles.timelineRow}>
                  <div className={styles.timelineHead}>
                    <span className={styles.timelineCompany}>{job.company}</span>
                    <span className={styles.monoMeta}>
                      {t('home.career.months', { count: months })}
                    </span>
                  </div>
                  <p className={styles.timelineRole}>
                    {job.position} · <span className={styles.monoMeta}>{range}</span>
                  </p>
                  <div className={styles.barTrack} aria-hidden="true">
                    <div className={styles.barFill} style={{ width: `${widthPct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div>
          <div className={styles.sectionHead}>
            <div className={styles.sectionTitleGroup}>
              <span className={styles.sectionEyebrow}>{t('home.writing.eyebrow')}</span>
              <h2>{t('home.writing.title')}</h2>
            </div>
            <Link to="/blog" className={styles.sectionLink}>
              <span>{t('home.writing.allPosts', { count: posts.length })}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.postList}>
            {latestPosts.map((post) => {
              const colour = getKindColour(blogKinds, post.kind)
              const kindName = blogKinds.find((item) => item.id === post.kind)?.name ?? post.kind

              return (
                <article key={post.id} className={styles.postRow}>
                  <div className={styles.postMeta}>
                    <span className={cx(kindBadgeBase, kindBadge[colour])}>{kindName}</span>
                    <span className={styles.monoMeta}>
                      {formatMonth(post.publishDate, currentLanguage)}
                    </span>
                  </div>
                  <a href={post.url} target="_blank" rel="noopener" className={styles.postLink}>
                    {post.title}
                  </a>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
