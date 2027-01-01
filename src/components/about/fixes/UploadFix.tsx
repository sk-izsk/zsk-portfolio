import * as styles from '@components/about/fixes/fixes.css'
import * as uploadStyles from '@components/about/fixes/uploads.css'
import { useFreezeMeter } from '@hooks/about/useFreezeMeter'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useTranslation } from '@localization/localize'
import React, { useRef } from 'react'

export const UploadFix: React.FC = () => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const ballRef = useRef<HTMLSpanElement>(null)
  const { longestFreeze, rowCount, status, read } = useFreezeMeter(ballRef)
  const isReading = status === 'reading'

  return (
    <div className={styles.rig}>
      <p className={styles.reading}>
        <span>{t('about.fixes.uploads.freeze')}</span>
        <b className={styles.readingValue}>{longestFreeze} ms</b>
      </p>
      <div className={uploadStyles.track}>
        <span ref={ballRef} className={uploadStyles.ball} />
      </div>
      <div className={styles.chips}>
        <button
          className={styles.chip}
          type="button"
          disabled={isReading}
          onClick={() => void read('page')}
        >
          {t('about.fixes.uploads.onPage')}
        </button>
        <button
          className={styles.chip}
          type="button"
          disabled={isReading}
          onClick={() => void read('background')}
        >
          {t('about.fixes.uploads.inBackground')}
        </button>
      </div>
      <p role="status">
        {t(`about.fixes.uploads.status.${status}`, {
          rows: rowCount.toLocaleString(`${currentLanguage}-CA`),
        })}
      </p>
    </div>
  )
}
