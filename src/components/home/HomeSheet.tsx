import * as styles from '@components/home/sheet.css'
import { getSheetNumber } from '@components/frame/sheets'
import { useContactInfo, usePersonalInfo, useServices } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'
import { Link } from 'react-router'

// The first sheet: who this is, what they do, and the three doors onward.
export const HomeSheet: React.FC = () => {
  const { t } = useTranslation()
  const personal = usePersonalInfo()
  const contact = useContactInfo()
  const services = useServices()

  const jumps = [
    { id: 'about', path: '/about', label: t('home.sheet.story') },
    { id: 'projects', path: '/projects', label: t('home.sheet.work') },
    { id: 'contact', path: '/contact', label: t('home.sheet.contact') },
  ]

  return (
    <div>
      {personal ? <p className={styles.lead}>{personal.intro}</p> : null}
      {personal ? (
        <p className={styles.availability}>
          <span className={styles.availabilityLabel}>{t('home.sheet.openTo')}</span>
          {personal.availability.map((item) => (
            <span key={item} className={styles.chip}>
              {item}
            </span>
          ))}
        </p>
      ) : null}

      <nav className={styles.jumps} aria-label={t('home.sheet.jumps')}>
        {jumps.map(({ id, path, label }) => (
          <Link key={path} to={path} className={styles.jump}>
            <span className={styles.jumpNumber} aria-hidden="true">
              {getSheetNumber(id)}
            </span>
            <span className={styles.jumpLabel}>{label}</span>
            <span className={styles.jumpArrow} aria-hidden="true">
              -&gt;
            </span>
          </Link>
        ))}
      </nav>

      {services ? (
        <div className={styles.services}>
          <h2 className={styles.servicesTitle}>{t('home.sheet.services')}</h2>
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <div key={service.id} className={styles.service}>
                <span className={styles.serviceNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceBody}>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {contact ? (
        <a className={styles.email} href={`mailto:${contact.email}`}>
          {t('home.next.email', { email: contact.email })}
        </a>
      ) : null}
    </div>
  )
}
