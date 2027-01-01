import type { Project } from '@app-types/portfolio'
import { getProjectPath } from '@routes/paths'
import { startTransition, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'

/**
 * Tracks the project opened in the Inspector drawer from the Projects index.
 * The URL decides whether the drawer is open, so browser Back closes it and direct links
 * open the standalone case study page instead.
 */
export const useProjectWindow = () => {
  const navigate = useNavigate()
  const { search } = useLocation()
  const [opened, setOpened] = useState<Project | null>(null)
  const isLeaving = useRef(false)

  return {
    opened,
    open: (project: Project) => {
      isLeaving.current = false
      startTransition(() => {
        setOpened(project)
        void navigate({ pathname: getProjectPath(project), search })
      })
    },
    close: () => {
      if (!isLeaving.current) {
        isLeaving.current = true
        void navigate(-1)
      }
    },
    forget: () => setOpened(null),
  }
}
