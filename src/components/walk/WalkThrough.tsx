import * as styles from '@components/walk/walkThrough.css'
import { preloadScreen } from '@routes/lazyScreens'
import { type Walk, useWalkStore } from '@stores/walkStore'
import { rooms } from '@styles/rooms.css'
import { cx } from '@utils/cn'
import { canAnimate } from '@utils/media'
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'

const DOOR_OPEN_MS = 330
const COVER_MS = 520
const REVEAL_MS = 380
const PAGE_WAIT_MS = 1500
const TOTAL_MS = 2500
const HEAVY_EASING = 'cubic-bezier(.7,0,.2,1)'
const REVEAL_EASING = 'cubic-bezier(.2,.8,.2,1)'

type WalkPhase = 'opening' | 'covering' | 'covered' | 'revealing' | 'done'

interface WalkRun {
  walk: Walk
  originPath: string
  phase: WalkPhase
  timers: Set<number>
  panelAnimation: Animation | null
  pageAnimation: Animation | null
  observer: MutationObserver | null
}

const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/'

const schedule = (run: WalkRun, callback: () => void, delay: number) => {
  const timer = window.setTimeout(() => {
    run.timers.delete(timer)
    callback()
  }, delay)
  run.timers.add(timer)
}

const stopRun = (run: WalkRun) => {
  run.timers.forEach((timer) => window.clearTimeout(timer))
  run.timers.clear()
  run.panelAnimation?.cancel()
  run.panelAnimation = null
  run.pageAnimation?.cancel()
  run.pageAnimation = null
  run.observer?.disconnect()
  run.observer = null
}

const getPage = () => document.querySelector<HTMLElement>('#main-content > *')

export const WalkThrough: React.FC = () => {
  const walk = useWalkStore((state) => state.walk)
  const finish = useWalkStore((state) => state.finish)
  const navigate = useNavigate()
  const navigateRef = useRef(navigate)
  const { pathname } = useLocation()
  const pathnameRef = useRef(pathname)
  const panelRef = useRef<HTMLDivElement>(null)
  const runRef = useRef<WalkRun | null>(null)
  const [hiddenWalk, setHiddenWalk] = useState<Walk | null>(null)

  useEffect(() => {
    navigateRef.current = navigate
    pathnameRef.current = pathname
  }, [navigate, pathname])

  useLayoutEffect(() => {
    if (!walk) {
      return
    }

    preloadScreen(walk.path)

    if (!canAnimate()) {
      navigateRef.current(walk.path)
      finish()
      return
    }

    const run: WalkRun = {
      walk,
      originPath: normalizePath(pathnameRef.current),
      phase: 'opening',
      timers: new Set(),
      panelAnimation: null,
      pageAnimation: null,
      observer: null,
    }
    runRef.current = run

    const startCover = () => {
      if (run.phase !== 'opening' || runRef.current !== run) {
        return
      }

      const panel = panelRef.current

      if (!panel) {
        run.phase = 'covered'
        navigateRef.current(walk.path)
        return
      }

      run.phase = 'covering'
      // The phone menu is a modal dialog, and only the top layer can cover one.
      panel.parentElement?.showPopover?.()
      const width = Math.max(window.innerWidth, 1)
      const height = Math.max(window.innerHeight, 1)
      const { left, top } = walk.from
      const animation = panel.animate(
        [
          {
            transform: `translate(${left}px, ${top}px) scale(${walk.from.width / width}, ${walk.from.height / height})`,
          },
          { transform: 'none' },
        ],
        { duration: COVER_MS, easing: HEAVY_EASING, fill: 'both' },
      )
      run.panelAnimation = animation
      void animation.finished.then(
        () => {
          if (runRef.current !== run || run.phase !== 'covering') {
            return
          }

          run.phase = 'covered'
          navigateRef.current(walk.path)
        },
        () => undefined,
      )
    }

    schedule(
      run,
      () => {
        if (runRef.current !== run || run.phase === 'done') {
          return
        }

        run.phase = 'done'
        stopRun(run)
        runRef.current = null
        finish()
      },
      TOTAL_MS,
    )

    if (walk.fromDoor) {
      schedule(run, startCover, DOOR_OPEN_MS)
    } else {
      startCover()
    }

    return () => {
      stopRun(run)

      if (runRef.current === run) {
        runRef.current = null
      }

      if (useWalkStore.getState().walk === run.walk) {
        finish()
      }
    }
  }, [walk, finish])

  useEffect(() => {
    const run = runRef.current

    if (!run) {
      return
    }

    const currentPath = normalizePath(pathname)
    const targetPath = normalizePath(run.walk.path)
    const beforeNavigation = run.phase === 'opening' || run.phase === 'covering'

    if (beforeNavigation) {
      if (currentPath !== run.originPath) {
        run.phase = 'done'
        stopRun(run)
        runRef.current = null
        finish()
      }

      return
    }

    if (run.phase !== 'covered' && run.phase !== 'revealing') {
      return
    }

    if (currentPath !== targetPath) {
      run.phase = 'done'
      stopRun(run)
      runRef.current = null
      finish()
      return
    }

    if (run.phase === 'revealing') {
      return
    }

    const reveal = (page: HTMLElement | null) => {
      if (runRef.current !== run || run.phase !== 'covered') {
        return
      }

      run.phase = 'revealing'
      run.observer?.disconnect()
      run.observer = null
      setHiddenWalk(run.walk)

      if (!page) {
        run.phase = 'done'
        stopRun(run)
        runRef.current = null
        finish()
        return
      }

      const animation = page.animate(
        [
          { transform: 'scale(.965)', opacity: 0 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: REVEAL_MS, easing: REVEAL_EASING },
      )
      run.pageAnimation = animation
      void animation.finished.then(
        () => {
          if (runRef.current !== run || run.phase !== 'revealing') {
            return
          }

          run.phase = 'done'
          run.pageAnimation = null
          stopRun(run)
          runRef.current = null
          finish()
        },
        () => undefined,
      )
    }

    const page = getPage()

    if (page) {
      reveal(page)
      return
    }

    const main = document.getElementById('main-content')

    if (main) {
      const observer = new MutationObserver(() => {
        const nextPage = getPage()

        if (nextPage) {
          observer.disconnect()
          reveal(nextPage)
        }
      })
      run.observer = observer
      observer.observe(main, { childList: true })
    }

    schedule(
      run,
      () => {
        if (runRef.current === run && run.phase === 'covered') {
          reveal(getPage())
        }
      },
      PAGE_WAIT_MS,
    )
  }, [pathname, finish])

  return (
    <>
      {walk && walk !== hiddenWalk ? (
        <div className={styles.walk} popover="manual" aria-hidden="true">
          <div ref={panelRef} className={cx(styles.panel, rooms[walk.room])} data-walk-panel="" />
        </div>
      ) : null}
    </>
  )
}
