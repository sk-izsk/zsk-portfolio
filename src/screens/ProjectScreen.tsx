import type { Project } from '@app-types/portfolio'
import { EntryModal } from '@components/blocks/EntryModal'
import NotFoundScreen from '@components/notFoundScreen/NotFoundScreen'
import { ProjectBlocks } from '@components/projects/ProjectBlocks'
import { ProjectLine } from '@components/projects/ProjectLine'
import { ProjectLinks } from '@components/projects/ProjectLinks'
import { ProjectPage } from '@components/projects/ProjectPage'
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
  const isOpen = Boolean(slug) && opened?.project.slug === slug

  if (slug && projects && !project) {
    return <NotFoundScreen />
  }

  if (project && !isOpen) {
    return <ProjectPage project={project} />
  }

  return (
    <Screen
      title={t('projects.title')}
      // The address is the project's while its window is open, so what gets shared is too.
      seoTitle={project?.title}
      description={project?.excerpt ?? t('projects.seoDescription')}
      path={project ? getProjectPath(project) : '/projects'}
    >
      {projects ? (
        <>
          <ProjectLine projects={projects} onOpen={open} />
          <ProjectBlocks projects={projects} onOpen={open} />
        </>
      ) : null}
      {opened ? (
        <EntryModal
          entry={opened.project}
          isOpen={isOpen}
          getOrigin={opened.getOrigin}
          onClose={close}
          onClosed={forget}
        >
          <ProjectLinks project={opened.project} />
        </EntryModal>
      ) : null}
    </Screen>
  )
}

export default ProjectScreen
