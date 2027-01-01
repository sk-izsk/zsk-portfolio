import type { Project } from '@app-types/portfolio'
import { BlockFilter } from '@components/blocks/BlockFilter'
import { empty } from '@components/blocks/blocks.css'
import { Locker } from '@components/projects/Locker'
import * as styles from '@components/projects/lockers.css'
import { useLockerMoves } from '@hooks/project/useLockerMoves'
import { useBlockFilter } from '@hooks/useBlockFilter'
import { useProjectKinds } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { visuallyHidden } from '@styles/layout.css'
import { arrangeLockers, countLockerFillers } from '@utils/projects'
import React from 'react'

interface LockerWallProps {
  projects: Project[]
  onOpen: (project: Project) => void
}

const fillerVents = (
  <span className={styles.vents}>
    <span className={styles.vent} />
    <span className={styles.vent} />
    <span className={styles.vent} />
  </span>
)

const renderFillers = (count: number, className: string, prefix: string) =>
  Array.from({ length: count }, (_, index) => (
    <li key={`${prefix}-${index}`} className={className} aria-hidden="true" role="presentation">
      {fillerVents}
    </li>
  ))

export const LockerWall: React.FC<LockerWallProps> = ({ projects, onOpen }) => {
  const { t } = useTranslation()
  const kinds = useProjectKinds() ?? []
  const { search, kind, found, setSearch, setKind } = useBlockFilter(projects)
  const lockers = arrangeLockers(found)
  const sizes = lockers.map(({ size }) => size)
  const signature = lockers.map(({ project, size }) => `${project.id}:${size}`).join(',')
  const wallRef = useLockerMoves(signature)

  return (
    <>
      <h2 className={visuallyHidden}>{t('projects.all')}</h2>
      <BlockFilter
        label={t('projects.search')}
        placeholder="React Native"
        search={search}
        onSearch={setSearch}
        kinds={kinds}
        kind={kind}
        onKind={setKind}
      />
      {found.length ? (
        <ul ref={wallRef} className={styles.wall}>
          {lockers.map(({ project, size }) => (
            <Locker key={project.id} project={project} size={size} onOpen={onOpen} />
          ))}
          {renderFillers(countLockerFillers(sizes, 6), styles.filler6, 'empty6')}
          {renderFillers(countLockerFillers(sizes, 4), styles.filler4, 'empty4')}
          {renderFillers(countLockerFillers(sizes, 2), styles.filler2, 'empty2')}
        </ul>
      ) : (
        <p className={empty}>{t('common.filters.empty')}</p>
      )}
    </>
  )
}
