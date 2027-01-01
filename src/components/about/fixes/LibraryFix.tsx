import * as styles from '@components/about/fixes/fixes.css'
import * as libraryStyles from '@components/about/fixes/library.css'
import { FixTabs } from '@components/about/fixes/FixTabs'
import { useTranslation } from '@localization/localize'
import React, { useState } from 'react'

const COLOURS = ['green', 'purple', 'orange'] as const
const APPS = ['app1', 'app2', 'app3'] as const

export const LibraryFix: React.FC = () => {
  const { t } = useTranslation()
  const [mode, setMode] = useState<'copies' | 'library'>('copies')
  const [colour, setColour] = useState<(typeof COLOURS)[number] | null>(null)
  // With copies, a change reaches one app. With the library, it reaches all of them.
  const updatedCount = !colour ? 0 : mode === 'copies' ? 1 : APPS.length

  return (
    <div className={styles.rig}>
      <FixTabs
        options={[
          { id: 'copies', label: t('about.fixes.library.copies') },
          { id: 'library', label: t('about.fixes.library.one') },
        ]}
        selected={mode}
        onSelect={(next) => {
          setMode(next)
          setColour(null)
        }}
      />
      <p>{t('about.fixes.library.pick')}</p>
      <div className={styles.chips}>
        {COLOURS.map((id) => (
          <button
            key={id}
            className={styles.chip}
            type="button"
            aria-pressed={colour === id}
            onClick={() => setColour(id)}
          >
            <span className={libraryStyles.swatch} data-tone={id} aria-hidden="true" />
            {t(`about.fixes.library.colours.${id}`)}
          </button>
        ))}
      </div>
      <div className={libraryStyles.apps}>
        {APPS.map((app, index) => (
          <div key={app} className={libraryStyles.app}>
            <span className={libraryStyles.appName}>{t(`about.fixes.library.apps.${app}`)}</span>
            <span
              className={libraryStyles.appButton}
              data-tone={index < updatedCount && colour ? colour : undefined}
            >
              {t('about.fixes.library.save')}
            </span>
          </div>
        ))}
      </div>
      <p className={styles.note} role="status">
        {t(`about.fixes.library.updated.${updatedCount}`)}
      </p>
    </div>
  )
}
