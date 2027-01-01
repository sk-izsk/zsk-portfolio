import type { Project } from '@app-types/portfolio'
import { EntryDetails } from '@components/blocks/EntryDetails'
import { ProjectLinks } from '@components/projects/ProjectLinks'
import * as styles from '@components/projects/projectPage.css'
import { Screen } from '@components/Screen'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useProjectKinds, useProjects } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import { kindBadge, kindBadgeBase } from '@styles/layout.css'
import { cx } from '@utils/cn'
import { formatMonth } from '@utils/dates'
import { getKindColour, splitTitle } from '@utils/projects'
import { ArrowLeft } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

interface ProjectPageProps {
  project: Project
}

export const ProjectPage: React.FC<ProjectPageProps> = ({ project }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const projects = useProjects() ?? []
  const kinds = useProjectKinds() ?? []
  const colour = getKindColour(kinds, project.kind)
  const kindName = kinds.find((item) => item.id === project.kind)?.name ?? project.kind
  const index = projects.findIndex((item) => item.slug === project.slug)
  const prev = index > 0 ? projects[index - 1] : undefined
  const next = index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined

  return (
    <Screen
      title={project.title}
      description={project.excerpt}
      path={getProjectPath(project)}
      eyebrow={t('projects.caseStudy')}
    >
      <Link to="/projects" className={styles.breadcrumb}>
        <ArrowLeft size={14} aria-hidden="true" />
        <span>{t('projects.backToAll')}</span>
      </Link>

      <div className={styles.specBar}>
        <span className={cx(kindBadgeBase, kindBadge[colour])}>{kindName}</span>
        {project.company ? <span>{project.company}</span> : null}
        {project.publishDate ? (
          <span>{formatMonth(project.publishDate, currentLanguage)}</span>
        ) : null}
        <span>{project.category}</span>
      </div>

      <article className={styles.dossierCard}>
        <EntryDetails entry={project}>
          <ProjectLinks project={project} />
          <Link to="/projects" className={styles.linkText}>
            {t('projects.backToAll')}
          </Link>
        </EntryDetails>
      </article>

      {prev || next ? (
        <nav className={styles.pager} aria-label={t('projects.pagination')}>
          {prev ? (
            <Link to={getProjectPath(prev)} className={styles.pagerLink}>
              <span className={styles.pagerLabel}>{t('projects.previous')}</span>
              <span className={styles.pagerTitle}>{splitTitle(prev.title).name}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={getProjectPath(next)} className={styles.pagerLinkNext}>
              <span className={styles.pagerLabel}>{t('projects.next')}</span>
              <span className={styles.pagerTitle}>{splitTitle(next.title).name}</span>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </Screen>
  )
}
