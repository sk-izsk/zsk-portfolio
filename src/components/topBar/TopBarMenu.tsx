import { LanguageLink } from '@components/topBar/LanguageLink'
import { ThemeToggle } from '@components/topBar/ThemeToggle'
import * as styles from '@components/topBar/topBarMenu.css'
import { TopBarNav } from '@components/topBar/TopBarNav'
import { useTopBarMenuDialog } from '@hooks/topBar/useTopBarMenuDialog'
import { usePersonalInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { FileText, Sparkles, X } from 'lucide-react'
import React, { type RefObject } from 'react'

interface TopBarMenuProps {
  buttonRef: RefObject<HTMLButtonElement | null>
  onClosed: () => void
}

export const TopBarMenu: React.FC<TopBarMenuProps> = ({ buttonRef, onClosed }) => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()
  const openAskAi = useAskAiWidgetStore((state) => state.open)
  const { dialogRef, close } = useTopBarMenuDialog(buttonRef, onClosed)

  const handleOpenAskAi = () => {
    close()
    openAskAi()
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.menu}
      aria-label={t('topBar.menu')}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          close()
        }
      }}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
    >
      <div className={styles.menuTop}>
        <span className={styles.menuTitle}>{t('topBar.dossierLabel')}</span>
        <button className={styles.closeButton} type="button" onClick={close}>
          <X size={15} aria-hidden="true" />
          <span>{t('topBar.close')}</span>
        </button>
      </div>
      <TopBarNav className={styles.menuNav} linkClassName={styles.menuLink} onNavigate={close} />
      <div className={styles.menuControls}>
        <div className={styles.menuRow}>
          <ThemeToggle className={styles.menuAction} showLabel />
          <LanguageLink className={styles.menuAction} />
        </div>
        <button className={styles.menuAccentAction} type="button" onClick={handleOpenAskAi}>
          <Sparkles size={15} aria-hidden="true" />
          <span>{t('askAi.triggerLabel')}</span>
        </button>
        {personalInfo ? (
          <a
            className={styles.menuPrimaryAction}
            href={personalInfo.resume_link}
            target="_blank"
            rel="noopener"
            onClick={close}
          >
            <FileText size={15} aria-hidden="true" />
            <span>{t('topBar.resume')}</span>
          </a>
        ) : null}
      </div>
    </dialog>
  )
}
