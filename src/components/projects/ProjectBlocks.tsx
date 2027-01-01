import type { Project } from '@app-types/portfolio'
import { BlockFilter } from '@components/blocks/BlockFilter'
import { empty } from '@components/blocks/blocks.css'
import * as styles from '@components/projects/projectsIndex.css'
import { useBlockFilter } from '@hooks/useBlockFilter'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useProjectKinds } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import { formatMonth } from '@utils/dates'
import { splitTitle } from '@utils/projects'
import React from 'react'
import { Link } from 'react-router'

interface ProjectBlocksProps {
  projects: Project[]
}

export const ProjectBlocks: React.FC<ProjectBlocksProps> = ({ projects }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const kinds = useProjectKinds() ?? []
  const { search, kind, found, setSearch, setKind } = useBlockFilter(projects)

  return (
    <div className={styles.index}>
      <div className={styles.toolbar}>
        <BlockFilter
          label={t('projects.search')}
          placeholder="React Native"
          search={search}
          onSearch={setSearch}
          kinds={kinds}
          kind={kind}
          onKind={setKind}
        />
      </div>
      <p className={styles.count} aria-live="polite">
        {t('projects.count', { count: found.length })}
      </p>
      {found.length ? (
        <ol className={styles.rows}>
          {found.map((project, index) => {
            const { name, text } = splitTitle(project.title)
            const category = kinds.find(({ id }) => id === project.kind)?.name
            const note =
              project.company ??
              (project.publishDate ? formatMonth(project.publishDate, currentLanguage) : '')

            return (
              <li className={styles.row} key={project.id}>
                <Link className={styles.projectLink} to={getProjectPath(project)}>
                  <span className={styles.number} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.projectCopy}>
                    <h2 className={styles.projectName}>{name}</h2>
                    {text ? <span className={styles.projectText}>{text}</span> : null}
                  </span>
                  <span className={styles.projectMeta}>
                    {category ? <span>{category}</span> : null}
                    {note ? <span>{note}</span> : null}
                  </span>
                  <span className={styles.arrow} aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      ) : (
        <p className={empty}>{t('common.filters.empty')}</p>
      )}
    </div>
  )
}
