import { usePage } from '@hooks/usePage'
import { getLanguageBase, getLanguageFromPath } from '@routes/paths'
import { type WalkRoom, useWalkStore } from '@stores/walkStore'
import { canAnimate } from '@utils/media'
import type { MouseEvent } from 'react'

interface WalkTarget {
  path: string
  room: WalkRoom
  element: Element
}

const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/'

const getWindowPath = () => {
  const pathname = window.location.pathname
  const base = getLanguageBase(getLanguageFromPath(pathname))
  const path = base === '/' ? pathname : pathname.slice(base.length) || '/'

  return normalizePath(path)
}

const startWalk = (path: string, room: WalkRoom, element: Element) => {
  const rect = element.getBoundingClientRect()
  const fromDoor = Boolean(element.querySelector('[data-door-leaf]'))

  useWalkStore.getState().start({
    path,
    room,
    from: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
    ...(fromDoor ? { fromDoor: true } : {}),
  })
}

const tryStart = (path: string, room: WalkRoom, element: Element, currentPath: string) => {
  if (
    !canAnimate() ||
    useWalkStore.getState().walk !== null ||
    normalizePath(path) === normalizePath(currentPath)
  ) {
    return false
  }

  startWalk(path, room, element)

  return true
}

// A walk without a click, such as the badge landing on a reader.
export const walkToFrom = (path: string, room: WalkRoom, element: Element) =>
  tryStart(path, room, element, getWindowPath())

export const useWalkTo = () => {
  const { path: currentPath } = usePage()

  return (event: MouseEvent<HTMLAnchorElement>, { path, room, element }: WalkTarget) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    if (tryStart(path, room, element, currentPath)) {
      event.preventDefault()
    }
  }
}
