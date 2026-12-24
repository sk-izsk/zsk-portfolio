import { LanguageLink } from '@components/topBar/LanguageLink'
import { ThemePicker } from '@components/topBar/ThemePicker'
import * as styles from '@components/topBar/topBarMenu.css'
import { barItem, menuButton } from '@components/topBar/topBar.css'
import { TopBarNav } from '@components/topBar/TopBarNav'
import { useTopBarMenuDialog } from '@hooks/topBar/useTopBarMenuDialog'
import { useTranslation } from '@localization/localize'
import { cx } from '@utils/cn'
import React, { type RefObject } from 'react'

interface TopBarMenuProps {
  buttonRef: RefObject<HTMLButtonElement | null>
  onClosed: () => void
}

// The phone and tablet menu. On Paper the button's dot grows until it fills the screen. On Fabric
// a cloth drops from the top with the pages sewn on.
export const TopBarMenu: React.FC<TopBarMenuProps> = ({ buttonRef, onClosed }) => {
  const { t } = useTranslation()
  const { dialogRef, close } = useTopBarMenuDialog(buttonRef, onClosed)

  return (
    <dialog
      ref={dialogRef}
      className={styles.menu}
      aria-label={t('topBar.menu')}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
    >
      <div className={styles.menuTop}>
        <span className={barItem}>Zeeshan</span>
        <button className={cx(menuButton, styles.closeButton)} type="button" onClick={close}>
          {t('topBar.close')}
        </button>
      </div>
      <TopBarNav
        className={styles.menuNav}
        linkClassName={styles.menuLink}
        hasHome
        onNavigate={close}
      />
      <div className={styles.menuControls}>
        <ThemePicker />
        <LanguageLink className={styles.menuControl} />
      </div>
    </dialog>
  )
}
