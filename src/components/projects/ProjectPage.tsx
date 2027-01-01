import type { Project } from '@app-types/portfolio'
import { RichText } from '@components/common/richText/RichText'
import { ProjectLinks } from '@components/projects/ProjectLinks'
import * as styles from '@components/projects/projectPage.css'
import { Screen } from '@components/Screen'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useProjectKinds } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import { formatMonth } from '@utils/dates'
import React from 'react'
import { Link } from 'react-router'

interface ProjectPageProps {
  project: Project
}

// The full page for a project, with its work details and links.
export const ProjectPage: React.FC<ProjectPageProps> = ({ project }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const kinds = useProjectKinds() ?? []
  const kindName = kinds.find(({ id }) => id === project.kind)?.name ?? project.kind

  return (
    <Screen
      title={project.title}
      description={project.excerpt}
      path={getProjectPath(project)}
      headingClassName={styles.title}
    >
      <div className={styles.details}>
        <aside className={styles.metadata} aria-label={t('projects.metadata')}>
          <dl>
            <div>
              <dt>{t('projects.category')}</dt>
              <dd>{kindName}</dd>
            </div>
            {project.company ? (
              <div>
                <dt>{t('projects.company')}</dt>
                <dd>{project.company}</dd>
              </div>
            ) : null}
            {project.publishDate ? (
              <div>
                <dt>{t('projects.date')}</dt>
                <dd>{formatMonth(project.publishDate, currentLanguage)}</dd>
              </div>
            ) : null}
            <div>
              <dt>{t('projects.tools')}</dt>
              <dd>{project.tags.join(', ')}</dd>
            </div>
          </dl>
        </aside>
        <div className={styles.content}>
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
          <div className={styles.actions}>
            <ProjectLinks project={project} />
            <Link to="/projects">{t('projects.backToAll')}</Link>
          </div>
        </div>
      </div>
    </Screen>
  )
}
