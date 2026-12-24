import { LanguageLink } from '@components/topBar/LanguageLink'
import { ThemeMenu } from '@components/topBar/ThemeMenu'
import * as styles from '@components/topBar/topBar.css'
import { TopBarMenu } from '@components/topBar/TopBarMenu'
import { TopBarNav } from '@components/topBar/TopBarNav'
import { useTranslation } from '@localization/localize'
import React, { useRef, useState } from 'react'
import { Link } from 'react-router'

export const TopBar: React.FC = () => {
  const { t } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  return (
    <header className={styles.bar}>
      <Link to="/" className={styles.barItem}>
        Zeeshan
      </Link>
      <div className={styles.wideOnly}>
        <TopBarNav className={styles.nav} linkClassName={styles.barItem} hasHome={false} />
        <div className={styles.controls}>
          <ThemeMenu />
          <LanguageLink className={styles.barItem} />
        </div>
      </div>
      <button
        ref={menuButtonRef}
        className={styles.menuButton}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen(true)}
      >
        {t('topBar.menu')}
      </button>
      {isMenuOpen ? (
        <TopBarMenu buttonRef={menuButtonRef} onClosed={() => setIsMenuOpen(false)} />
      ) : null}
    </header>
  )
}
