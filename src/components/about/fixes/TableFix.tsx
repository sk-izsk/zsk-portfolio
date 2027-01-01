import * as styles from '@components/about/fixes/fixes.css'
import * as tableStyles from '@components/about/fixes/tables.css'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useTranslation } from '@localization/localize'
import React, { useState } from 'react'

const ROW_COUNT = 10_000
const ROW_HEIGHT = 44
const LIST_HEIGHT = 320
// Rows kept ready just outside the view, so a fast scroll shows no gap.
const SPARE_ROWS = 2
const PLACES = ['reception', 'dock', 'floor', 'server', 'garage', 'roof'] as const

export const TableFix: React.FC = () => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const [scrollTop, setScrollTop] = useState(0)
  const first = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - SPARE_ROWS)
  const last = Math.min(ROW_COUNT, first + Math.ceil(LIST_HEIGHT / ROW_HEIGHT) + SPARE_ROWS * 2)
  const rows = Array.from({ length: last - first }, (_, index) => first + index)
  const formatNumber = new Intl.NumberFormat(`${currentLanguage}-CA`).format

  return (
    <div className={styles.rig}>
      <p className={styles.reading}>
        <span>{t('about.fixes.tables.rows')}</span>
        <b className={styles.readingValue}>{rows.length}</b>
      </p>
      <div
        className={tableStyles.list}
        style={{ height: LIST_HEIGHT }}
        role="region"
        aria-label={t('about.fixes.tables.label')}
        tabIndex={0}
        onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
      >
        <div style={{ height: ROW_COUNT * ROW_HEIGHT }}>
          {rows.map((row) => (
            <div
              key={row}
              className={tableStyles.listRow}
              style={{ height: ROW_HEIGHT, top: row * ROW_HEIGHT }}
            >
              <span>{t('about.fixes.tables.visit', { number: formatNumber(row + 1) })}</span>
              <span>{t(`about.fixes.tables.places.${PLACES[(row * 7) % PLACES.length]}`)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
