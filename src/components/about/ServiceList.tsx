import * as styles from '@components/about/about.css'
import { useServices } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

export const ServiceList: React.FC = () => {
  const { t } = useTranslation()
  const services = useServices()

  return (
    <section id="services" className={styles.section} aria-labelledby="about-services-heading">
      <div className={styles.sectionHeader}>
        <span className={styles.sectionEyebrow}>{t('about.sections.services')}</span>
        <h2 id="about-services-heading">{t('about.services')}</h2>
      </div>
      <div className={styles.serviceGrid}>
        {services?.map(({ id, title, description }, index) => (
          <div key={id} className={styles.serviceCard}>
            <span className={styles.serviceIndex} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3>{title}</h3>
            <p className={styles.serviceText}>{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
