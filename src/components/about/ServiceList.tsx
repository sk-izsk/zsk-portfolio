import { serviceList, serviceText } from '@components/about/about.css'
import { useServices } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { block } from '@styles/layout.css'
import React from 'react'

export const ServiceList: React.FC = () => {
  const { t } = useTranslation()
  const services = useServices()

  return (
    <div className={block}>
      <h2>{t('about.services')}</h2>
      <div className={serviceList}>
        {services?.map(({ id, title, description }) => (
          <div key={id}>
            <h3>{title}</h3>
            <p className={serviceText}>{description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
