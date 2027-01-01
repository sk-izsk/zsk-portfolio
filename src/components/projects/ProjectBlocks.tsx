import type { Project } from '@app-types/portfolio'
import { BlockFilter } from '@components/blocks/BlockFilter'
import * as styles from '@components/blocks/blocks.css'
import { useBlockFilter } from '@hooks/useBlockFilter'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useProjectKinds } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import { kindBadge, kindBadgeBase } from '@styles/layout.css'
import { cx } from '@utils/cn'
import { formatMonth } from '@utils/dates'
import { getKindColour, splitTitle } from '@utils/projects'
import { FlaskConical } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

interface ProjectBlocksProps {
  projects: Project[]
  onOpen: (project: Project) => void
}

export const ProjectBlocks: React.FC<ProjectBlocksProps> = ({ projects, onOpen }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const kinds = useProjectKinds() ?? []
  const { search, kind, found, setSearch, setKind } = useBlockFilter(projects)

  const countsByKind = projects.reduce<Record<string, number>>((acc, item) => {
    acc[item.kind] = (acc[item.kind] ?? 0) + 1
    return acc
  }, {})

  const groups = [
    { id: 'work', projects: found.filter((project) => project.kind === 'work') },
    { id: 'own', projects: found.filter((project) => project.kind !== 'work') },
  ] as const

  return (
    <section aria-labelledby="all-projects-heading">
      <h2 id="all-projects-heading" style={{ marginBottom: '20px' }}>
        {t('projects.all')}
      </h2>
      <BlockFilter
        label={t('projects.search')}
        placeholder="React Native"
        search={search}
        onSearch={setSearch}
        kinds={kinds}
        kind={kind}
        onKind={setKind}
        totalCount={projects.length}
        matchCount={found.length}
        countsByKind={countsByKind}
      />

      {found.length ? null : <p className={styles.empty}>{t('common.filters.empty')}</p>}

      {groups.map((group) =>
        group.projects.length ? (
          <React.Fragment key={group.id}>
            <div className={styles.groupHeader}>
              <h3 className={styles.groupTitle}>{t(`projects.groups.${group.id}`)}</h3>
              <span className={styles.groupCount}>{group.projects.length}</span>
            </div>
            <ul className={styles.projectGrid}>
              {group.projects.map((project) => {
                const { name, text } = splitTitle(project.title)
                const colour = getKindColour(kinds, project.kind)
                const kindName =
                  kinds.find((item) => item.id === project.kind)?.name ?? project.kind
                const note =
                  project.company ??
                  (project.publishDate ? formatMonth(project.publishDate, currentLanguage) : '')

                return (
                  <li key={project.id}>
                    <Link
                      to={getProjectPath(project)}
                      className={styles.projectCard}
                      onClick={(event) => {
                        if (
                          !event.metaKey &&
                          !event.ctrlKey &&
                          !event.shiftKey &&
                          !event.altKey &&
                          event.button === 0
                        ) {
                          event.preventDefault()
                          onOpen(project)
                        }
                      }}
                    >
                      <div className={styles.cardMeta}>
                        <span className={cx(kindBadgeBase, kindBadge[colour])}>{kindName}</span>
                        {note ? <span className={styles.cardNote}>{note}</span> : null}
                      </div>
                      <div>
                        <h4 className={styles.cardHeading}>{name}</h4>
                        {text ? <p className={styles.cardSubtitle}>{text}</p> : null}
                      </div>
                      <p className={styles.cardExcerpt}>{project.excerpt}</p>
                      <div className={styles.cardTags}>
                        {project.tags.slice(0, 4).map((tag) => (
                          <span key={tag} className={styles.tagChip}>
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 4 ? (
                          <span className={styles.cardNote}>+{project.tags.length - 4}</span>
                        ) : null}
                        {project.about_demo ? (
                          <span className={styles.demoIndicator}>
                            <FlaskConical size={11} aria-hidden="true" />
                            <span>{t('projects.demoTag')}</span>
                          </span>
                        ) : null}
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </React.Fragment>
        ) : null,
      )}
    </section>
  )
}
