import { LanguageLink } from '@components/topBar/LanguageLink'
import * as styles from '@components/topBar/topBar.css'
import { TopBarMenu } from '@components/topBar/TopBarMenu'
import { TopBarNav } from '@components/topBar/TopBarNav'
import { usePersonalInfo } from '@hooks/usePortfolioData'
import { useWalkTo } from '@hooks/useWalkTo'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { trackGaEvent } from '@utils/analytics'
import { ASK_AI_BUTTON_ID, ASK_AI_PANEL_ID } from '@utils/askAi'
import { cx } from '@utils/cn'
import React, { useRef, useState } from 'react'
import { Link } from 'react-router'

export const TopBar: React.FC = () => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()
  const isAskAiOpen = useAskAiWidgetStore((state) => state.isOpen)
  const toggleAskAi = useAskAiWidgetStore((state) => state.toggle)
  const walkTo = useWalkTo()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const handleAskAiClick = () => {
    if (!isAskAiOpen) {
      trackGaEvent('AskAi', 'chat_open_click', 'Open chat')
    }

    toggleAskAi()
  }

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
      <button
        id={ASK_AI_BUTTON_ID}
        className={styles.desk}
        type="button"
        onClick={handleAskAiClick}
        aria-expanded={isAskAiOpen}
        aria-controls={ASK_AI_PANEL_ID}
      >
        {t('topBar.askAi')}
      </button>
      {isMenuOpen ? (
        <TopBarMenu buttonRef={menuButtonRef} onClosed={() => setIsMenuOpen(false)} />
      ) : null}
    </header>
  )
}
