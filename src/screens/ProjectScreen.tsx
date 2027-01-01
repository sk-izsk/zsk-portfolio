import type { Project } from '@app-types/portfolio'
import { InspectorDrawer } from '@components/blocks/InspectorDrawer'
import NotFoundScreen from '@components/notFoundScreen/NotFoundScreen'
import { ProjectBlocks } from '@components/projects/ProjectBlocks'
import { ProjectLinks } from '@components/projects/ProjectLinks'
import { ProjectPage } from '@components/projects/ProjectPage'
import { ProjectSpotlight } from '@components/projects/ProjectSpotlight'
import { Screen } from '@components/Screen'
import { useProjectWindow } from '@hooks/project/useProjectWindow'
import { useProjects } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import React from 'react'
import { useParams } from 'react-router'

const ProjectScreen: React.FC = () => {
  const { t } = useTranslation()
  const { slug } = useParams()
  const projects = useProjects()
  const { opened, open, close, forget } = useProjectWindow()
  const project: Project | undefined = projects?.find((item) => item.slug === slug)
  const isOpen = Boolean(slug) && opened?.slug === slug

  if (slug && projects && !project) {
    return <NotFoundScreen />
  }

  if (project && !isOpen) {
    return <ProjectPage project={project} />
  }

  return (
    <Screen
      title={t('projects.title')}
      eyebrow={t('projects.eyebrow')}
      seoTitle={project?.title}
      description={project?.excerpt ?? t('projects.seoDescription')}
      path={project ? getProjectPath(project) : '/projects'}
    >
      {projects ? (
        <>
          <ProjectSpotlight projects={projects} onOpen={open} />
          <ProjectBlocks projects={projects} onOpen={open} />
        </>
      ) : null}
      {opened ? (
        <InspectorDrawer
          entry={opened}
          eyebrow={opened.company ?? opened.category}
          isOpen={isOpen}
          onClose={close}
          onClosed={forget}
        >
          <ProjectLinks project={opened} />
        </InspectorDrawer>
      ) : null}
    </Screen>
  )
}

export default ProjectScreen
