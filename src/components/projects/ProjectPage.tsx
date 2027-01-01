import type { Project } from '@app-types/portfolio'
import { RichText } from '@components/common/richText/RichText'
import { ProjectLinks } from '@components/projects/ProjectLinks'
import * as styles from '@components/projects/projectPage.css'
import { Screen } from '@components/Screen'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import { visuallyHidden } from '@styles/layout.css'
import { formatMonth } from '@utils/dates'
import { splitTitle } from '@utils/projects'
import React from 'react'
import { Link } from 'react-router'

interface ProjectPageProps {
  project: Project
}

// What a direct link to a project opens. From the Projects page the same details open in a window.
export const ProjectPage: React.FC<ProjectPageProps> = ({ project }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const { name, text } = splitTitle(project.title)
  const note =
    project.company ??
    (project.publishDate ? formatMonth(project.publishDate, currentLanguage) : '')
  const tags = project.tags.join(', ')

  return (
    <Screen
      title={project.title}
      description={project.excerpt}
      path={getProjectPath(project)}
      headingClassName={styles.heading}
      beforeHeading={
        <Link className={styles.back} to="/projects">
          {t('projects.backToAll')}
        </Link>
      }
      heading={
        <>
          <span>{name}</span>
          {text ? (
            <>
              <span className={visuallyHidden}>: </span>
              <span className={styles.titleText}>{text}</span>
            </>
          ) : null}
        </>
      }
    >
      <div className={styles.columns}>
        <div className={styles.story}>
          <p className={styles.excerpt}>{project.excerpt}</p>
          {project.shortDescription ? (
            <RichText className={styles.description} content={project.shortDescription} />
          ) : null}
          <ul className={styles.highlights}>
            {project.highlights.map((highlight) => (
              <li key={highlight}>
                <RichText content={highlight} variant="inline" />
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.facts}>
          {note ? <p>{note}</p> : null}
          {tags ? <p>{tags}</p> : null}
          <div className={styles.links}>
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </Screen>
  )
}
