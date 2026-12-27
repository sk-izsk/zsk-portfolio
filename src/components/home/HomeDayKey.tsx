import * as styles from '@components/home/home.css'
import { useTranslation } from '@localization/localize'
import { selectTheme, useThemeStore } from '@stores/themeStore'
import { getActivity } from '@utils/homeDays'
import { getDayInk, MARK_INKS } from '@utils/homeShapes'
import React from 'react'

// One level of each kind: quiet, active and busy.
const LEVELS = [0, 1, 4]

export const HomeDayKey: React.FC = () => {
  const { t } = useTranslation()
  const theme = useThemeStore(selectTheme)

  return (
    <div className={styles.key}>
      {LEVELS.map((level) => {
        const activity = getActivity(level)

        return (
          <span key={activity} className={styles.keyItem}>
            <span
              className={styles.keyMark}
              data-activity={activity}
              style={{ background: theme.inks[MARK_INKS[getDayInk(level, theme.look)]] }}
            />
            {t(`home.key.${activity}`)}
          </span>
        )
      })}
    </div>
  )
}
