import { LanguageLink } from '@components/topBar/LanguageLink'
import * as styles from '@components/topBar/topBar.css'
import { TopBarMenu } from '@components/topBar/TopBarMenu'
import { TopBarNav } from '@components/topBar/TopBarNav'
import { usePersonalInfo } from '@hooks/usePortfolioData'
import { useWalkTo } from '@hooks/useWalkTo'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { cx } from '@utils/cn'
import React, { useRef, useState } from 'react'
import { Link } from 'react-router'

export const TopBar: React.FC = () => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()
  const openAskAi = useAskAiWidgetStore((state) => state.open)
  const walkTo = useWalkTo()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  return (
    <header className={styles.bar}>
      <Link
        to="/"
        className={styles.name}
        onClick={(event) =>
          walkTo(event, { path: '/', room: 'home', element: event.currentTarget })
        }
      >
        Zeeshan
      </Link>
      <TopBarNav />
      {personalInfo ? (
        <a
          className={cx(styles.side, styles.cv)}
          href={personalInfo.resume_link}
          target="_blank"
          rel="noopener"
        >
          {t('topBar.resume')}
        </a>
      ) : null}
      <LanguageLink className={styles.side} />
      <button
        ref={menuButtonRef}
        className={styles.menu}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen(true)}
      >
        {t('topBar.menu')}
      </button>
      <button className={styles.desk} type="button" onClick={openAskAi}>
        {t('topBar.askAi')}
      </button>
      {isMenuOpen ? (
        <TopBarMenu buttonRef={menuButtonRef} onClosed={() => setIsMenuOpen(false)} />
      ) : null}
    </header>
  )
}
