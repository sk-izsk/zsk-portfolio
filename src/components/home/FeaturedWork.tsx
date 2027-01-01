import * as styles from '@components/home/home.css'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useProjectKinds, useProjects } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import { kindBadge, kindBadgeBase } from '@styles/layout.css'
import { cx } from '@utils/cn'
import { formatMonth } from '@utils/dates'
import { getKindColour, splitTitle } from '@utils/projects'
import { ArrowRight, ArrowUpRight, FlaskConical } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

const FEATURED_SLUGS = [
  'access-management',
  'shared-ui-library',
  'shared-sdks',
  'tubewise',
] as const

export const FeaturedWork: React.FC = () => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const projects = useProjects() ?? []
  const kinds = useProjectKinds() ?? []

  const picked = FEATURED_SLUGS.flatMap((slug) => {
    const match = projects.find((project) => project.slug === slug)
    return match ? [match] : []
  })
  const featured = picked.length === FEATURED_SLUGS.length ? picked : projects.slice(0, 4)

  if (!featured.length) {
    return null
  }

  return (
    <section className={styles.homeBlock} aria-labelledby="featured-work-heading">
      <div className={styles.sectionHead}>
        <div className={styles.sectionTitleGroup}>
          <span className={styles.sectionEyebrow}>{t('home.featured.eyebrow')}</span>
          <h2 id="featured-work-heading">{t('home.featured.title')}</h2>
        </div>
        <Link to="/projects" className={styles.sectionLink}>
          <span>{t('home.featured.allProjects', { count: projects.length })}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <div className={styles.workGrid}>
        {featured.map((project, index) => {
          const { name, text } = splitTitle(project.title)
          const colour = getKindColour(kinds, project.kind)
          const kindName = kinds.find((item) => item.id === project.kind)?.name ?? project.kind
          const note =
            project.company ??
            (project.publishDate ? formatMonth(project.publishDate, currentLanguage) : '')

          return (
            <article key={project.id} className={styles.workCard}>
              <div className={styles.workCardMeta}>
                <div className={styles.workCardMetaLeft}>
                  <span className={styles.monoMeta} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={cx(kindBadgeBase, kindBadge[colour])}>{kindName}</span>
                </div>
                {note ? <span className={styles.monoMeta}>{note}</span> : null}
              </div>

              <div>
                <h3 className={styles.workCardTitle}>
                  <Link to={getProjectPath(project)} className={styles.workCardLink}>
                    {name}
                  </Link>
                </h3>
                {text ? <p className={styles.workCardSubtitle}>{text}</p> : null}
              </div>

              <p className={styles.workCardExcerpt}>{project.excerpt}</p>

              <div className={styles.tagRow}>
                {project.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className={styles.tagPill}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className={styles.workCardFooter}>
                <Link to={getProjectPath(project)} className={styles.readoutLink}>
                  <span>{t('home.featured.inspect')}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                {project.about_demo ? (
                  <Link to={`/about#${project.about_demo}`} className={styles.demoPill}>
                    <FlaskConical size={12} aria-hidden="true" />
                    <span>{t('home.featured.liveDemo')}</span>
                  </Link>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
