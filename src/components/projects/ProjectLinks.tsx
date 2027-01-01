import type { Project } from '@app-types/portfolio'
import { Button } from '@components/common/button/Button'
import * as styles from '@components/projects/projectPage.css'
import { useTranslation } from '@localization/localize'
import { ExternalLink, FlaskConical } from 'lucide-react'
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
        <Button as="a" href={demo_link} target="_blank" rel="noopener" variant="primary">
          <span>{t('projects.live')}</span>
          <ExternalLink size={14} aria-hidden="true" />
        </Button>
      ) : null}
      {url ? (
        <Button as="a" href={url} target="_blank" rel="noopener" variant="secondary">
          <span>{t('projects.code')}</span>
          <ExternalLink size={14} aria-hidden="true" />
        </Button>
      ) : null}
      {about_demo ? (
        <Link to={`/about#${about_demo}`} className={styles.linkText}>
          <FlaskConical size={14} aria-hidden="true" />
          <span>{t('projects.aboutDemo')}</span>
        </Link>
      ) : null}
      {company ? <p className={styles.privateNote}>{t('projects.private', { company })}</p> : null}
    </>
  )
}
