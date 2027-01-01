import * as styles from '@components/about/fixes/fixes.css'
import { FixTabs } from '@components/about/fixes/FixTabs'
import { useTranslation } from '@localization/localize'
import React, { useState } from 'react'

const START_COLOUR = '#1d4fc4'
const COLOURS = [
  { id: 'green', value: '#0b6b4a' },
  { id: 'purple', value: '#6a2bc4' },
  { id: 'orange', value: '#b8400a' },
] as const
const APPS = ['app1', 'app2', 'app3'] as const

export const LibraryFix: React.FC = () => {
  const { t } = useTranslation()
  const [mode, setMode] = useState<'copies' | 'library'>('copies')
  const [colour, setColour] = useState<string | null>(null)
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
        {COLOURS.map(({ id, value }) => (
          <button
            key={id}
            className={styles.swatch}
            style={{ background: value }}
            type="button"
            aria-label={t(`about.fixes.library.colours.${id}`)}
            onClick={() => setColour(value)}
          />
        ))}
      </div>
      <div className={styles.apps}>
        {APPS.map((app, index) => (
          <div key={app} className={styles.app}>
            <span>{t(`about.fixes.library.apps.${app}`)}</span>
            <span
              className={styles.appButton}
              style={{ background: index < updatedCount && colour ? colour : START_COLOUR }}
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
