import * as styles from '@components/home/home.css'
import { useTranslation } from '@localization/localize'
import React from 'react'

const METRIC_IDS = ['swift', 'duplicate', 'alfred', 'writing'] as const

export const ImpactStrip: React.FC = () => {
  const { t } = useTranslation()

  return (
    <div className={styles.impactBand}>
      <div className={styles.impactGrid}>
        {METRIC_IDS.map((id) => (
          <div key={id} className={styles.metricCell}>
            <span className={styles.metricValue}>{t(`home.metrics.${id}.value`)}</span>
            <span className={styles.metricLabel}>{t(`home.metrics.${id}.label`)}</span>
            <span className={styles.metricNote}>{t(`home.metrics.${id}.note`)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
