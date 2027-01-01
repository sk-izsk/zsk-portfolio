import * as styles from '@components/home/home.css'
import { useBlogPosts } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

const METRIC_IDS = ['swift', 'duplicate', 'alfred', 'writing'] as const

export const ImpactStrip: React.FC = () => {
  const { t } = useTranslation()
  const blogCount = useBlogPosts()?.length ?? 22

  return (
    <div className={styles.impactBand}>
      <div className={styles.impactGrid}>
        {METRIC_IDS.map((id) => (
          <div key={id} className={styles.metricCell}>
            <span className={styles.metricValue}>
              {id === 'writing' ? String(blogCount) : t(`home.metrics.${id}.value`)}
            </span>
            <span className={styles.metricLabel}>{t(`home.metrics.${id}.label`)}</span>
            <span className={styles.metricNote}>{t(`home.metrics.${id}.note`)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
