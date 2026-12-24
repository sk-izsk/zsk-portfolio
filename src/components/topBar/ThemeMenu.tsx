import { ColourSwatch } from '@components/topBar/ColourSwatch'
import * as styles from '@components/topBar/themePicker.css'
import { ThemePicker } from '@components/topBar/ThemePicker'
import { barItem } from '@components/topBar/topBar.css'
import { useTranslation } from '@localization/localize'
import { useThemeStore } from '@stores/themeStore'
import { cx } from '@utils/cn'
import React, { useId } from 'react'

export const ThemeMenu: React.FC = () => {
  const { t } = useTranslation()
  const panelId = useId()
  const colour = useThemeStore(({ look, colours }) => colours[look])

  return (
    <>
      <button className={cx(barItem, styles.themeButton)} type="button" popoverTarget={panelId}>
        <ColourSwatch name={colour} />
        {t('topBar.theme')}
      </button>
      <div id={panelId} className={styles.panel} popover="auto">
        <ThemePicker />
      </div>
    </>
  )
}
