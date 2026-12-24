import { ColourSwatch } from '@components/topBar/ColourSwatch'
import * as styles from '@components/topBar/themePicker.css'
import { useColourSwitch } from '@hooks/topBar/useColourSwitch'
import { useTranslation } from '@localization/localize'
import { useThemeStore } from '@stores/themeStore'
import { colourNames, type Look, themes } from '@utils/theme'
import React from 'react'

const LOOKS: Look[] = ['paper', 'fabric']

// The look and its colours, for the panel on a wide screen and the menu on a phone.
export const ThemePicker: React.FC = () => {
  const { t } = useTranslation()
  const look = useThemeStore((state) => state.look)
  const colours = useThemeStore((state) => state.colours)
  const switchColour = useColourSwitch()

  return (
    <div className={styles.picker} role="group" aria-label={t('topBar.theme')}>
      <div className={styles.looks}>
        {LOOKS.map((name) => (
          <button
            key={name}
            className={styles.look}
            type="button"
            aria-pressed={name === look}
            onClick={(event) => switchColour(colours[name], event.currentTarget)}
          >
            {t(`topBar.look.${name}`)}
          </button>
        ))}
      </div>
      <div className={styles.colours}>
        {colourNames
          .filter((name) => themes[name].look === look)
          .map((name) => (
            <button
              key={name}
              className={styles.colour}
              type="button"
              aria-label={t(`topBar.colour.${name}`)}
              aria-pressed={name === colours[look]}
              onClick={(event) => switchColour(name, event.currentTarget)}
            >
              <ColourSwatch name={name} />
            </button>
          ))}
      </div>
      {/* The pressed button already says this to a screen reader. */}
      <p aria-hidden="true">{t(`topBar.colour.${colours[look]}`)}</p>
    </div>
  )
}
