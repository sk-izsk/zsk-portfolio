import type { Project } from '@app-types/portfolio'
import * as styles from '@components/projects/lockers.css'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { getProjectPath } from '@routes/paths'
import { formatMonth } from '@utils/dates'
import { splitTitle, type LockerSize } from '@utils/projects'
import React, { type MouseEvent } from 'react'
import { Link } from 'react-router'

interface LockerProps {
  project: Project
  size: LockerSize
  onOpen: (project: Project) => void
}

const wantsNewTab = ({ metaKey, ctrlKey, shiftKey, altKey }: MouseEvent) =>
  metaKey || ctrlKey || shiftKey || altKey

export const Locker: React.FC<LockerProps> = ({ project, size, onOpen }) => {
  const { currentLanguage } = useLanguageSwitch()
  const { name, text } = splitTitle(project.title)
  const note =
    project.company ??
    (project.publishDate ? formatMonth(project.publishDate, currentLanguage) : '')
  const tags = project.tags.slice(0, 3)
  const showsTextOnDoor = text && size !== 'single'

  return (
    <li className={styles.locker} data-locker-id={project.id} data-size={size}>
      <Link
        className={styles.link}
        to={getProjectPath(project)}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (!wantsNewTab(event)) {
            event.preventDefault()
            // Safari does not focus a clicked link, and the window grows out of the focused one.
            event.currentTarget.focus()
            onOpen(project)
          }
        }}
      >
        <div className={styles.inside}>
          {text ? <p className={styles.insideText}>{text}</p> : null}
          {tags.length ? (
            <div className={styles.tags}>
              {tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <div className={styles.door}>
          <div>
            <h3 className={styles.name}>{name}</h3>
            {showsTextOnDoor ? (
              <p className={styles.touchText} aria-hidden="true">
                {text}
              </p>
            ) : null}
          </div>
          <div className={styles.doorBottom}>
            <span className={styles.note}>{note}</span>
            <span className={styles.vents} aria-hidden="true">
              <span className={styles.vent} />
              <span className={styles.vent} />
              <span className={styles.vent} />
            </span>
          </div>
        </div>
      </Link>
    </li>
  )
}
