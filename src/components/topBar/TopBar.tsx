import { LanguageLink } from '@components/topBar/LanguageLink'
import { ThemeToggle } from '@components/topBar/ThemeToggle'
import * as styles from '@components/topBar/topBar.css'
import { TopBarMenu } from '@components/topBar/TopBarMenu'
import { TopBarNav } from '@components/topBar/TopBarNav'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { Menu, Sparkles } from 'lucide-react'
import React, { useRef, useState } from 'react'
import { Link } from 'react-router'

const BrandMark = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
    <rect
      x="0.75"
      y="0.75"
      width="24.5"
      height="24.5"
      rx="3"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M5.5 8.5H11.5L5.5 17.5H11.5"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <path
      d="M14.5 17.5V8.5L17.5 13.5L20.5 8.5V17.5"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
)

export const TopBar: React.FC = () => {
  const { t } = useTranslation()
  const openAskAi = useAskAiWidgetStore((state) => state.open)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  return (
    <header className={styles.bar}>
      <div className={styles.barInner}>
        <Link to="/" className={styles.brand}>
          <BrandMark />
          <span>Zeeshan</span>
          <span className={styles.statusDot} aria-hidden="true" />
        </Link>
        <div className={styles.wideOnly}>
          <TopBarNav className={styles.nav} linkClassName={styles.navLink} />
          <div className={styles.controls}>
            <button className={styles.askButton} type="button" onClick={openAskAi}>
              <Sparkles size={13} aria-hidden="true" />
              <span>{t('askAi.triggerLabel')}</span>
            </button>
            <ThemeToggle className={styles.iconButton} />
            <LanguageLink className={styles.iconButton} compact />
          </div>
        </div>
        <div className={styles.mobileControls}>
          <LanguageLink className={styles.iconButton} compact />
          <button
            ref={menuButtonRef}
            className={styles.menuButton}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={15} aria-hidden="true" />
            <span>{t('topBar.menu')}</span>
          </button>
        </div>
        {isMenuOpen ? (
          <TopBarMenu buttonRef={menuButtonRef} onClosed={() => setIsMenuOpen(false)} />
        ) : null}
      </div>
    </header>
  )
}
