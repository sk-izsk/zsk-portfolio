import type { Project } from '@app-types/portfolio'
import { Button } from '@components/common/button/Button'
import * as styles from '@components/projects/projectSpotlight.css'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useProjectKinds } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import { kindBadge, kindBadgeBase } from '@styles/layout.css'
import { cx } from '@utils/cn'
import { formatMonth } from '@utils/dates'
import { getHungProjects, getKindColour, splitTitle } from '@utils/projects'
import { ArrowUpRight } from 'lucide-react'
import React, { useState } from 'react'

interface ProjectSpotlightProps {
  projects: Project[]
  onOpen: (project: Project) => void
}

export const ProjectSpotlight: React.FC<ProjectSpotlightProps> = ({ projects, onOpen }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const kinds = useProjectKinds() ?? []
  const featured = getHungProjects(projects)
  const [activeIndex, setActiveIndex] = useState(0)

  if (!featured.length) {
    return null
  }

  const active = featured[activeIndex] ?? featured[0]
  const colour = getKindColour(kinds, active.kind)
  const kindName = kinds.find((item) => item.id === active.kind)?.name ?? active.kind
  const note =
    active.company ?? (active.publishDate ? formatMonth(active.publishDate, currentLanguage) : '')

  return (
    <section className={styles.spotlight} aria-label={t('projects.spotlight.title')}>
      <div className={styles.spotlightTop}>
        <span>{t('projects.spotlight.title')}</span>
        <span>
          {String(activeIndex + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
        </span>
      </div>

      <div className={styles.spotlightGrid}>
        <div className={styles.tabList} role="group" aria-label={t('projects.spotlight.select')}>
          {featured.map((project, index) => {
            const { name } = splitTitle(project.title)

            return (
              <button
                key={project.id}
                type="button"
                className={styles.tabButton}
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                <span className={styles.tabIndex} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{name}</span>
              </button>
            )
          })}
        </div>

        <div className={styles.panel} aria-live="polite">
          <div className={styles.panelContent}>
            <div className={styles.panelMeta}>
              <span className={cx(kindBadgeBase, kindBadge[colour])}>{kindName}</span>
              {note ? <span className={styles.panelNote}>{note}</span> : null}
            </div>
            <h2 className={styles.panelTitle}>{active.title}</h2>
            <p className={styles.panelExcerpt}>{active.excerpt}</p>
            <ul className={styles.highlights}>
              {active.highlights.slice(0, 3).map((item) => (
                <li key={item}>{item.replaceAll('**', '')}</li>
              ))}
            </ul>
          </div>

          <div className={styles.panelFooter}>
            <div className={styles.tagRow}>
              {active.tags.slice(0, 4).map((tag) => (
                <span key={tag} className={styles.tagChip}>
                  {tag}
                </span>
              ))}
            </div>
            <Button
              as="link"
              to={getProjectPath(active)}
              variant="primary"
              onClick={(event) => {
                if (
                  !event.metaKey &&
                  !event.ctrlKey &&
                  !event.shiftKey &&
                  !event.altKey &&
                  event.button === 0
                ) {
                  event.preventDefault()
                  onOpen(active)
                }
              }}
            >
              <span>{t('projects.spotlight.open')}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
