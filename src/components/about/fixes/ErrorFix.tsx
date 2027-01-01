import * as errorStyles from '@components/about/fixes/errors.css'
import * as styles from '@components/about/fixes/fixes.css'
import { FixTabs } from '@components/about/fixes/FixTabs'
import { useTranslation } from '@localization/localize'
import React, { useState } from 'react'

const RAW_LOG = `ERR provisioning.sync FAILED
{"tenant":"4471","op":"badge.assign",
 "cause":"E_BADGE_DUP","retry":3,"ack":false}`

export const ErrorFix: React.FC = () => {
  const { t } = useTranslation()
  const [view, setView] = useState<'raw' | 'plain'>('raw')

  return (
    <div className={styles.rig}>
      <FixTabs
        options={[
          { id: 'raw', label: t('about.fixes.errors.raw') },
          { id: 'plain', label: t('about.fixes.errors.plain') },
        ]}
        selected={view}
        onSelect={setView}
      />
      <div className={errorStyles.errorBox} aria-live="polite">
        {view === 'raw' ? (
          <pre className={errorStyles.rawLog}>{RAW_LOG}</pre>
        ) : (
          <>
            <b className={errorStyles.errorTitle}>{t('about.fixes.errors.message')}</b>
            <p>{t('about.fixes.errors.advice')}</p>
          </>
        )}
      </div>
    </div>
  )
}
