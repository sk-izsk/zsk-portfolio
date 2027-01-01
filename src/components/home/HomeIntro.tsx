import { Button } from '@components/common/button/Button'
import { button } from '@components/common/button/button.css'
import * as styles from '@components/home/homeIntro.css'
import { useContactInfo, usePersonalInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { lead, links } from '@styles/layout.css'
import { cx } from '@utils/cn'
import React from 'react'
import { Link } from 'react-router'

type AvailabilityKey =
  | 'home.availabilityValues.fullTime'
  | 'home.availabilityValues.remote'
  | 'home.availabilityValues.hybrid'
  | 'home.availabilityValues.onsite'

const getAvailabilityKey = (value: string): AvailabilityKey | null => {
  switch (value) {
    case 'Full time':
      return 'home.availabilityValues.fullTime'
    case 'Remote':
      return 'home.availabilityValues.remote'
    case 'Hybrid':
      return 'home.availabilityValues.hybrid'
    case 'Onsite':
      return 'home.availabilityValues.onsite'
    default:
      return null
  }
}

export const HomeIntro: React.FC = () => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()
  const contact = useContactInfo()

  if (!personalInfo || !contact) {
    return null
  }

  const availability = personalInfo.availability
    .flatMap((value) => {
      const key = getAvailabilityKey(value)
      return key ? [t(key)] : []
    })
    .join(', ')

  return (
    <div className={styles.intro}>
      <h2 className={styles.name}>{personalInfo.name}</h2>
      <p className={styles.profession}>{personalInfo.profession}</p>
      <p className={styles.facts}>
        <span>{personalInfo.location.city}</span>
        <span>
          {t('home.availability')}: {availability}
        </span>
      </p>
      <p className={cx(lead, styles.bio)}>{personalInfo.intro}</p>
      <div className={links}>
        <Link className={button} to="/projects">
          {t('home.projects')}
        </Link>
        <Link className={button} to="/contact">
          {t('home.contact')}
        </Link>
        <Button as="a" href={personalInfo.resume_link} target="_blank" rel="noopener">
          {t('home.resume')}
        </Button>
        <a className={styles.email} href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
      </div>
    </div>
  )
}
