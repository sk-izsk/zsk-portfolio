import type { Project } from '@app-types/portfolio'
import { getProjectPath } from '@routes/paths'
import type { GeniePoint } from '@utils/genie'
import { startTransition, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'

interface OpenProject {
  project: Project
  getOrigin?: () => GeniePoint
}

/**
 * The project opened from the Projects page. The address decides whether its window is open, so
 * the back button closes it, and a reload or a shared link shows the page of the project instead.
 */
export const useProjectWindow = () => {
  const navigate = useNavigate()
  const { search } = useLocation()
  const [opened, setOpened] = useState<OpenProject | null>(null)
  // Going back takes a moment. A second click on Close must not go back twice.
  const isLeaving = useRef(false)

  return {
    opened,
    open: (project: Project, getOrigin?: () => GeniePoint) => {
      isLeaving.current = false
      // The router changes the address in a transition, and the window has to appear with it.
      startTransition(() => {
        setOpened({ project, getOrigin })
        // The search stays, because the blocks under the window are filtered by it.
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
