import { AboutSection } from '@components/about/AboutSection'
import * as styles from '@components/about/sheet.css'
import { useServices } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

export const ServiceList: React.FC = () => {
  const { t } = useTranslation()
  const services = useServices()

  return (
    <AboutSection number="04" title={t('about.services')}>
      <div className={styles.serviceGrid}>
        {services?.map(({ id, title, description }, index) => (
          <div key={id} className={styles.service}>
            <span className={styles.serviceNumber} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className={styles.rowTitle}>{title}</h3>
            <p className={styles.serviceText}>{description}</p>
          </div>
        ))}
      </div>
    </AboutSection>
  )
}
