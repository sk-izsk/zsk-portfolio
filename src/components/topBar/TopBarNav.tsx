import * as styles from '@components/topBar/topBar.css'
import { usePage } from '@hooks/usePage'
import { useWalkTo } from '@hooks/useWalkTo'
import { useTranslation } from '@localization/localize'
import { PAGES } from '@routes/paths'
import { rooms } from '@styles/rooms.css'
import { cx } from '@utils/cn'
import React from 'react'
import { Link } from 'react-router'

// The order a visitor walks past the rooms, left to right.
const NAV_IDS = ['projects', 'about', 'blog', 'contact'] as const

const pagePaths = new Map(PAGES.map((page) => [page.id, page.path]))

export const NAV_PAGES = NAV_IDS.map((id) => ({
  id,
  path: pagePaths.get(id) ?? '/',
}))

export const TopBarNav: React.FC = () => {
  const { t } = useTranslation()
  const { id: activeId } = usePage()
  const walkTo = useWalkTo()

  return (
    <nav className={styles.nav} aria-label={t('topBar.label')}>
      {NAV_PAGES.map(({ id, path }) => (
        <Link
          key={id}
          to={path}
          className={cx(styles.mini, rooms[id])}
          aria-current={id === activeId ? 'page' : undefined}
          onClick={(event) => {
            const element =
              event.currentTarget.querySelector<HTMLElement>('[data-mini-door]') ??
              event.currentTarget
            walkTo(event, { path, room: id, element })
          }}
        >
          <span className={styles.miniDoor} data-mini-door="" aria-hidden="true" />
          {t(`topBar.nav.${id}`)}
        </Link>
      ))}
    </nav>
  )
}
