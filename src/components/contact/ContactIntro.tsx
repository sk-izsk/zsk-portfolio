import * as styles from '@components/contact/contact.css'
import { usePersonalInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

type AvailabilityKey =
  | 'contact.availabilityValues.fullTime'
  | 'contact.availabilityValues.remote'
  | 'contact.availabilityValues.hybrid'
  | 'contact.availabilityValues.onsite'

const getAvailabilityKey = (value: string): AvailabilityKey | null => {
  switch (value) {
    case 'Full time':
      return 'contact.availabilityValues.fullTime'
    case 'Remote':
      return 'contact.availabilityValues.remote'
    case 'Hybrid':
      return 'contact.availabilityValues.hybrid'
    case 'Onsite':
      return 'contact.availabilityValues.onsite'
    default:
      return null
  }
}

export const ContactIntro: React.FC = () => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()

  if (!personalInfo) {
    return null
  }

  const availability = personalInfo.availability
    .flatMap((value) => {
      const key = getAvailabilityKey(value)
      return key ? [t(key)] : []
    })
    .join(', ')

  return (
    <div className={styles.words}>
      <p className={styles.big}>{t('contact.intro')}</p>
      <p className={styles.facts}>
        <span>{personalInfo.location.city}</span>
        <span>
          {t('contact.availability')}: {availability}
        </span>
      </p>
    </div>
  )
}
