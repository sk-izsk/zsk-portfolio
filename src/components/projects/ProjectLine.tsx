import type { Project } from '@app-types/portfolio'
import { Button } from '@components/common/button/Button'
import * as styles from '@components/projects/projectLine.css'
import { useClothesline } from '@hooks/project/useClothesline'
import { useThemeStore } from '@stores/themeStore'
import { useTranslation } from '@localization/localize'
import type { GeniePoint } from '@utils/genie'
import { getCenter } from '@utils/genieLayer'
import { getHungProjects, splitTitle } from '@utils/projects'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import React, { useRef } from 'react'

interface ProjectLineProps {
  projects: Project[]
  onOpen: (project: Project, getOrigin: () => GeniePoint) => void
}

export const ProjectLine: React.FC<ProjectLineProps> = ({ projects, onOpen }) => {
  const { t } = useTranslation()
  const isPaper = useThemeStore(({ look }) => look === 'paper')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hung = getHungProjects(projects)
  const { hasFailed, selected, hint, select } = useClothesline(
    canvasRef,
    hung.map(({ title, print = '' }) => ({ name: splitTitle(title).name, print })),
    (index, point) => onOpen(hung[index], () => point),
  )
  const project = hung[selected]

  if (!project) {
    return null
  }

  const { name, text } = splitTitle(project.title)

  return (
    <div className={styles.line}>
      {hasFailed ? null : (
        <div className={styles.view}>
          {/* The same projects are in the buttons below, which every visitor can use. */}
          <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
          {hint ? (
            <span
              className={styles.hint}
              style={{ left: hint.x + 18, top: hint.y + 20 }}
              aria-hidden="true"
            >
              {t(`projects.line.${hint.action}`)}
            </span>
          ) : null}
          <button
            className={styles.previous}
            type="button"
            aria-label={t('projects.line.previous')}
            disabled={selected === 0}
            onClick={() => select(selected - 1)}
          >
            <ChevronLeft size={30} strokeWidth={3} aria-hidden="true" />
          </button>
          <button
            className={styles.next}
            type="button"
            aria-label={t('projects.line.next')}
            disabled={selected === hung.length - 1}
            onClick={() => select(selected + 1)}
          >
            <ChevronRight size={30} strokeWidth={3} aria-hidden="true" />
          </button>
        </div>
      )}
      <div className={styles.caption}>
        <div className={styles.pins}>
          {hung.map((item, index) => (
            <button
              key={item.id}
              className={styles.pin}
              type="button"
              aria-label={splitTitle(item.title).name}
              aria-current={index === selected || undefined}
              onClick={() => select(index)}
            >
              <span className={styles.pinBar} />
            </button>
          ))}
        </div>
        <p role="status">
          <b className={styles.name}>{name}</b>
          <br />
          {project.company
            ? t('projects.line.atCompany', { text, company: project.company })
            : text}
        </p>
        <Button
          type="button"
          onClick={({ currentTarget }) =>
            onOpen(project, () => getCenter(canvasRef.current ?? currentTarget))
          }
        >
          {t('projects.line.openProject', { name })}
        </Button>
        {hasFailed ? null : (
          <p className={styles.help}>
            {t(isPaper ? 'projects.line.helpPaper' : 'projects.line.help')}
          </p>
        )}
      </div>
    </div>
  )
}
