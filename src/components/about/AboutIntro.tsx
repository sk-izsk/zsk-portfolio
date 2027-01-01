import * as styles from '@components/about/about.css'
import { Button } from '@components/common/button/Button'
import { usePersonalInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { FileText, MapPin } from 'lucide-react'
import React from 'react'

const SECTION_LINKS = [
  { id: 'fixes', key: 'fixes' },
  { id: 'impact', key: 'impact' },
  { id: 'experience', key: 'experience' },
  { id: 'services', key: 'services' },
  { id: 'skills', key: 'skills' },
  { id: 'education', key: 'education' },
] as const

export const AboutIntro: React.FC = () => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()

  if (!personalInfo) {
    return null
  }

  return (
    <>
      <div className={styles.introPlate}>
        <p className={styles.introLead}>{personalInfo.intro}</p>
        <p className={styles.introBio}>{personalInfo.bio}</p>
        <div className={styles.chipRow}>
          <span className={styles.specChip}>
            <MapPin size={13} aria-hidden="true" />
            <span>
              {personalInfo.location.city}, {personalInfo.location.country}
            </span>
          </span>
          {personalInfo.availability.map((item) => (
            <span key={item} className={styles.specChip}>
              {item}
            </span>
          ))}
        </div>
        <div className={styles.introActions}>
          <Button
            as="a"
            href={personalInfo.resume_link}
            target="_blank"
            rel="noopener"
            variant="primary"
          >
            <FileText size={16} aria-hidden="true" />
            <span>{t('about.resume')}</span>
          </Button>
          <Button as="link" to="/projects" variant="secondary">
            {t('topBar.nav.projects')}
          </Button>
        </div>
      </div>

      <nav className={styles.jumpRail} aria-label={t('about.jumpLabel')}>
        {SECTION_LINKS.map(({ id, key }) => (
          <a key={id} href={`#${id}`} className={styles.jumpLink}>
            {t(`about.jump.${key}`)}
          </a>
        ))}
      </nav>
    </>
  )
}
