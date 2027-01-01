import * as styles from '@components/home/home.css'
import { useTranslation } from '@localization/localize'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

const DEMOS = ['forms', 'library', 'uploads', 'tables', 'sessions', 'emails', 'errors'] as const

export const LiveBenchStrip: React.FC = () => {
  const { t } = useTranslation()

  return (
    <section className={styles.homeBlock} aria-labelledby="live-bench-heading">
      <div className={styles.benchPlate}>
        <div className={styles.sectionHead} style={{ marginBottom: 0 }}>
          <div className={styles.sectionTitleGroup}>
            <span className={styles.sectionEyebrow}>{t('home.bench.eyebrow')}</span>
            <h2 id="live-bench-heading">{t('home.bench.title')}</h2>
            <p className={styles.workCardExcerpt} style={{ maxWidth: '64ch' }}>
              {t('home.bench.body')}
            </p>
          </div>
          <Link to="/about#forms" className={styles.sectionLink}>
            <span>{t('home.bench.cta')}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.benchChips}>
          {DEMOS.map((id, index) => (
            <Link key={id} to={`/about#${id}`} className={styles.benchChip}>
              <span>
                <span className={styles.benchChipIndex} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {t(`home.bench.items.${id}`)}
              </span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
