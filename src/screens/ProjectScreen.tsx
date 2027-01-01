import type { Project } from '@app-types/portfolio'
import NotFoundScreen from '@components/notFoundScreen/NotFoundScreen'
import { ProjectBlocks } from '@components/projects/ProjectBlocks'
import { ProjectPage } from '@components/projects/ProjectPage'
import * as projectStyles from '@components/projects/projectsIndex.css'
import { Screen } from '@components/Screen'
import { useProjects } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'
import { useParams } from 'react-router'

const ProjectScreen: React.FC = () => {
  const { t } = useTranslation()
  const { slug } = useParams()
  const projects = useProjects()
  const project: Project | undefined = projects?.find((item) => item.slug === slug)

  if (slug && projects && !project) {
    return <NotFoundScreen />
  }

  if (project) {
    return <ProjectPage project={project} />
  }

  return (
    <Screen
      title={t('projects.title')}
      description={t('projects.seoDescription')}
      path="/projects"
      headingClassName={projectStyles.title}
    >
      {projects ? <ProjectBlocks projects={projects} /> : null}
    </Screen>
  )
}

export default ProjectScreen
