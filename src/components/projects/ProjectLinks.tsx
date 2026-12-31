import type { Project } from '@app-types/portfolio'
import { Button } from '@components/common/button/Button'
import { useTranslation } from '@localization/localize'
import React from 'react'
import { Link } from 'react-router'

interface ProjectLinksProps {
  project: Project
}

export const ProjectLinks: React.FC<ProjectLinksProps> = ({ project }) => {
  const { t } = useTranslation()
  const { company, url, demo_link, about_demo } = project

  return (
    <>
      {demo_link ? (
        <Button as="a" href={demo_link} target="_blank" rel="noopener">
          {t('projects.live')}
        </Button>
      ) : null}
      {url ? (
        <a href={url} target="_blank" rel="noopener">
          {t('projects.code')}
        </a>
      ) : null}
      {about_demo ? <Link to={`/about#${about_demo}`}>{t('projects.aboutDemo')}</Link> : null}
      {company ? <p>{t('projects.private', { company })}</p> : null}
    </>
  )
}
