import { Door } from '@components/door/Door'
import { Badge } from '@components/home/Badge'
import * as styles from '@components/home/hallway.css'
import { useBadge } from '@hooks/home/useBadge'
import { usePersonalInfo, useProjects } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { canAnimate } from '@utils/media'
import React, { useEffect, useRef, useState } from 'react'

const AJAR_DELAY_MS = 1700
const AJAR_DURATION_MS = 1300

type HallRoom = 'projects' | 'about' | 'blog' | 'contact'

const DOORS: readonly { room: HallRoom; path: string; titleKey: string }[] = [
  { room: 'projects', path: '/projects', titleKey: 'topBar.nav.projects' },
  { room: 'about', path: '/about', titleKey: 'topBar.nav.about' },
  { room: 'blog', path: '/blog', titleKey: 'topBar.nav.blog' },
  { room: 'contact', path: '/contact', titleKey: 'topBar.nav.contact' },
]

export const Hallway: React.FC = () => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()
  const projects = useProjects()
  const hostRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const strapRef = useRef<SVGPathElement>(null)
  const [isProjectsAjar, setIsProjectsAjar] = useState(false)
  const nearDoor = useBadge({ hostRef, badgeRef, strapRef })

  useEffect(() => {
    if (!canAnimate()) {
      return
    }

    const startTimer = window.setTimeout(() => setIsProjectsAjar(true), AJAR_DELAY_MS)
    const endTimer = window.setTimeout(
      () => setIsProjectsAjar(false),
      AJAR_DELAY_MS + AJAR_DURATION_MS,
    )

    return () => {
      window.clearTimeout(startTimer)
      window.clearTimeout(endTimer)
    }
  }, [])

  if (!personalInfo) {
    return null
  }

  const getDoorNote = (room: HallRoom) => {
    switch (room) {
      case 'projects':
        return projects ? t('home.doors.projects', { count: projects.length }) : undefined
      case 'about':
        return t('home.doors.about')
      case 'blog':
        return t('home.doors.blog')
      case 'contact':
        return t('home.doors.contact')
    }
  }

  return (
    <>
      <div ref={hostRef} className={styles.say}>
        <p className={styles.sayText}>
          {t('home.paragraph')} <span className={styles.more}>{t('home.paragraphMore')}</span>
        </p>
        <div className={styles.strapFallback} data-strap-fallback="" aria-hidden="true" />
        <Badge ref={badgeRef} name={personalInfo.name} job={personalInfo.title} />
      </div>
      <div className={styles.doors}>
        {DOORS.map((door) => (
          <Door
            key={door.room}
            to={door.path}
            room={door.room}
            title={t(door.titleKey)}
            note={getDoorNote(door.room)}
            state={
              nearDoor === door.room
                ? 'near'
                : door.room === 'projects' && isProjectsAjar
                  ? 'ajar'
                  : 'closed'
            }
            hasReader
          />
        ))}
      </div>
      <svg className={styles.strap} aria-hidden="true">
        <path ref={strapRef} className={styles.strapPath} />
      </svg>
      <p className={styles.tip}>{t('home.tip')}</p>
    </>
  )
}
