import type { Project } from '@app-types/portfolio'
import * as styles from '@components/projects/projectIndex.css'
import { useBlockFilter } from '@hooks/useBlockFilter'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useProjectKinds } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import { formatMonth } from '@utils/dates'
import { splitTitle } from '@utils/projects'
import React, { Fragment } from 'react'
import { Link } from 'react-router'

interface ProjectIndexProps {
  projects: Project[]
  onOpen: (project: Project) => void
}

// Every project as one row of a catalogue: number, name, note. Click opens the window.
export const ProjectIndex: React.FC<ProjectIndexProps> = ({ projects, onOpen }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const kinds = useProjectKinds() ?? []
  const { search, kind, found, setSearch, setKind } = useBlockFilter(projects)
  const groups = [
    { id: 'work', projects: found.filter((project) => project.kind === 'work') },
    { id: 'own', projects: found.filter((project) => project.kind !== 'work') },
  ] as const
  // The number keeps its place in the whole list, whatever the filter shows.
  const numbers = new Map(found.map((project, index) => [project.id, index + 1]))

  const wantsNewTab = ({ metaKey, ctrlKey, shiftKey, altKey }: React.MouseEvent) =>
    metaKey || ctrlKey || shiftKey || altKey

  return (
    <div className={styles.index}>
      <div className={styles.filter}>
        <label className={styles.searchLabel}>
          {t('projects.search')}
          <input
            className={styles.searchInput}
            type="search"
            value={search}
            placeholder="React Native"
            autoComplete="off"
            enterKeyHint="search"
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <div className={styles.kinds} role="group" aria-label={t('common.filters.label')}>
          <button
            className={styles.kind}
            type="button"
            aria-pressed={!kind}
            onClick={() => setKind(undefined)}
          >
            {t('common.filters.all')}
          </button>
          {kinds.map(({ id, name }) => (
            <button
              key={id}
              className={styles.kind}
              type="button"
              aria-pressed={kind === id}
              onClick={() => setKind(id)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {found.length ? null : <p className={styles.empty}>{t('common.filters.empty')}</p>}

      {groups.map((group) =>
        group.projects.length ? (
          <Fragment key={group.id}>
            <h2 className={styles.groupTitle}>{t(`projects.groups.${group.id}`)}</h2>
            <ul className={styles.list}>
              {group.projects.map((project) => {
                const { name, text } = splitTitle(project.title)
                const note =
                  project.company ??
                  (project.publishDate ? formatMonth(project.publishDate, currentLanguage) : '')

                return (
                  <li key={project.id}>
                    <Link
                      className={styles.row}
                      to={getProjectPath(project)}
                      aria-haspopup="dialog"
                      onClick={(event) => {
                        if (!wantsNewTab(event)) {
                          event.preventDefault()
                          onOpen(project)
                        }
                      }}
                    >
                      <span className={styles.rowNumber} aria-hidden="true">
                        {String(numbers.get(project.id)).padStart(2, '0')}
                      </span>
                      <span className={styles.rowMain}>
                        <h4 className={styles.rowTitle}>{name}</h4>
                        {text ? <span className={styles.rowText}>{text}</span> : null}
                      </span>
                      {note ? <span className={styles.rowNote}>{note}</span> : null}
                      <span className={styles.rowArrow} aria-hidden="true">
                        -&gt;
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </Fragment>
        ) : null,
      )}
    </div>
  )
}
