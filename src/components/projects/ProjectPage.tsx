import type { Project } from '@app-types/portfolio'
import { EntryDetails } from '@components/blocks/EntryDetails'
import { ProjectLinks } from '@components/projects/ProjectLinks'
import * as styles from '@components/projects/projectPage.css'
import { Screen } from '@components/Screen'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import React from 'react'
import { Link } from 'react-router'

interface ProjectPageProps {
  project: Project
}

// What a direct link to a project opens. From the Projects page the same details open in a window.
export const ProjectPage: React.FC<ProjectPageProps> = ({ project }) => {
  const { t } = useTranslation()

  return (
    <Screen
      title={project.title}
      description={project.excerpt}
      path={getProjectPath(project)}
      headingClassName={styles.title}
    >
      <div className={styles.details}>
        <EntryDetails entry={project}>
          <ProjectLinks project={project} />
          <Link to="/projects">{t('projects.backToAll')}</Link>
        </EntryDetails>
      </div>
    </Screen>
  )
}
