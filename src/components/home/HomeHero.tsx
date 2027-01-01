import { Button } from '@components/common/button/Button'
import { ArchitectureSchematic } from '@components/home/ArchitectureSchematic'
import * as styles from '@components/home/home.css'
import { useContactInfo, usePersonalInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { FileText, Mail, Sparkles } from 'lucide-react'
import React from 'react'

export const HomeHero: React.FC = () => {
  const { t } = useTranslation()
  const personalInfo = usePersonalInfo()
  const contact = useContactInfo()
  const openAskAi = useAskAiWidgetStore((state) => state.open)

  return (
    <div className={styles.heroSection}>
      <div className={styles.heroGrid}>
        <div className={styles.heroLeft}>
          <div className={styles.telemetryRow}>
            <span className={styles.telemetryText}>{t('home.hero.telemetry')}</span>
            <span className={styles.availabilityPill}>
              <span className={styles.availabilityDot} aria-hidden="true" />
              <span>{t('home.hero.availability')}</span>
            </span>
          </div>

          <h1 className={styles.heroHeading} tabIndex={-1}>
            <span>{personalInfo?.name ?? t('home.hero.name')}</span>
            <span className={styles.heroRole}>{personalInfo?.title ?? t('home.hero.role')}</span>
          </h1>

          {personalInfo ? <p className={styles.heroIntro}>{personalInfo.intro}</p> : null}

          <div className={styles.heroActions}>
            {personalInfo ? (
              <Button
                as="a"
                href={personalInfo.resume_link}
                target="_blank"
                rel="noopener"
                variant="primary"
              >
                <FileText size={16} aria-hidden="true" />
                <span>{t('home.hero.resume')}</span>
              </Button>
            ) : null}
            <Button type="button" variant="accent" onClick={openAskAi}>
              <Sparkles size={16} aria-hidden="true" />
              <span>{t('home.hero.askAi')}</span>
            </Button>
          </div>

          {contact ? (
            <div className={styles.heroEmailRow}>
              <Mail size={14} aria-hidden="true" />
              <span>{t('home.hero.directLabel')}</span>
              <a className={styles.heroEmailLink} href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </div>
          ) : null}
        </div>

        <ArchitectureSchematic />
      </div>
    </div>
  )
}
