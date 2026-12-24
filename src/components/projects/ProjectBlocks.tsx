import type { Project } from '@app-types/portfolio'
import { BlockFilter } from '@components/blocks/BlockFilter'
import { BlockGrid } from '@components/blocks/BlockGrid'
import { empty, groupTitle } from '@components/blocks/blocks.css'
import { useBlockFilter } from '@hooks/useBlockFilter'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useProjectKinds } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { getProjectPath } from '@routes/paths'
import { block } from '@styles/layout.css'
import { formatMonth } from '@utils/dates'
import type { GeniePoint } from '@utils/genie'
import { getKindColour, splitTitle } from '@utils/projects'
import React from 'react'

interface ProjectBlocksProps {
  projects: Project[]
  onOpen: (project: Project, getOrigin: () => GeniePoint) => void
}

export const ProjectBlocks: React.FC<ProjectBlocksProps> = ({ projects, onOpen }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const kinds = useProjectKinds() ?? []
  const { search, kind, found, setSearch, setKind } = useBlockFilter(projects)
  const groups = [
    { id: 'work', projects: found.filter((project) => project.kind === 'work') },
    { id: 'own', projects: found.filter((project) => project.kind !== 'work') },
  ] as const

  const openById = (id: number, getOrigin: () => GeniePoint) => {
    const project = projects.find((item) => item.id === id)

    if (project) {
      onOpen(project, getOrigin)
    }
  }

  return (
    <div className={block}>
      <h2>{t('projects.all')}</h2>
      <BlockFilter
        label={t('projects.search')}
        placeholder="React Native"
        search={search}
        onSearch={setSearch}
        kinds={kinds}
        kind={kind}
        onKind={setKind}
      />
      {found.length ? null : <p className={empty}>{t('common.filters.empty')}</p>}
      {groups.map((group) =>
        group.projects.length ? (
          <React.Fragment key={group.id}>
            <h3 className={groupTitle}>{t(`projects.groups.${group.id}`)}</h3>
            <BlockGrid
              heading="h4"
              blocks={group.projects.map((project) => {
                const { name, text } = splitTitle(project.title)

                return {
                  id: project.id,
                  href: getProjectPath(project),
                  title: name,
                  text,
                  note:
                    project.company ??
                    (project.publishDate ? formatMonth(project.publishDate, currentLanguage) : ''),
                  colour: getKindColour(kinds, project.kind),
                }
              })}
              onOpen={openById}
            />
          </React.Fragment>
        ) : null,
      )}
    </div>
  )
}
