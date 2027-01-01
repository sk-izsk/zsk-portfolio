import { Door } from '@components/door/Door'
import * as styles from '@components/topBar/topBarMenu.css'
import { NAV_PAGES } from '@components/topBar/TopBarNav'
import { usePersonalInfo } from '@hooks/usePortfolioData'
import { useTopBarMenuDialog } from '@hooks/topBar/useTopBarMenuDialog'
import { useTranslation } from '@localization/localize'
import React, { type RefObject, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'

interface TopBarMenuProps {
  buttonRef: RefObject<HTMLButtonElement | null>
  onClosed: () => void
}

// The phone menu: the hallway again, with four tall doors and plain links below them.
export const TopBarMenu: React.FC<TopBarMenuProps> = ({ buttonRef, onClosed }) => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()
  const { pathname } = useLocation()
  const pathAtOpen = useRef(pathname)
  const { dialogRef, close } = useTopBarMenuDialog(buttonRef, onClosed)

  useEffect(() => {
    if (pathname !== pathAtOpen.current) {
      close()
    }
  }, [pathname, close])

  return (
    <dialog
      ref={dialogRef}
      className={styles.menu}
      aria-label={t('topBar.menu')}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          close()
        }
      }}
    >
      <button className={styles.closeButton} type="button" onClick={close}>
        {t('topBar.close')}
      </button>
      <div className={styles.doors}>
        {NAV_PAGES.map(({ id, path }) => (
          <Door key={id} to={path} room={id} title={t(`topBar.nav.${id}`)} />
        ))}
      </div>
      <div className={styles.menuLinks}>
        <Link className={styles.menuLink} to="/" onClick={close}>
          {t('topBar.nav.home')}
        </Link>
        {personalInfo ? (
          <a
            className={styles.menuLink}
            href={personalInfo.resume_link}
            target="_blank"
            rel="noopener"
            onClick={close}
          >
            {t('topBar.resume')}
          </a>
        ) : null}
      </div>
    </dialog>
  )
}
