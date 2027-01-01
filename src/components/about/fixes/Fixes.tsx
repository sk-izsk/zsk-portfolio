import { EmailFix } from '@components/about/fixes/EmailFix'
import { ErrorFix } from '@components/about/fixes/ErrorFix'
import * as styles from '@components/about/fixes/fixes.css'
import * as aboutStyles from '@components/about/about.css'
import { FormFix } from '@components/about/fixes/FormFix'
import { LibraryFix } from '@components/about/fixes/LibraryFix'
import { SessionFix } from '@components/about/fixes/SessionFix'
import { TableFix } from '@components/about/fixes/TableFix'
import { UploadFix } from '@components/about/fixes/UploadFix'
import { useTranslation } from '@localization/localize'
import { ChevronDown } from 'lucide-react'
import React from 'react'
import { useLocation } from 'react-router'

const FIXES = [
  { id: 'forms', Demo: FormFix },
  { id: 'library', Demo: LibraryFix },
  { id: 'uploads', Demo: UploadFix },
  { id: 'tables', Demo: TableFix },
  { id: 'sessions', Demo: SessionFix },
  { id: 'emails', Demo: EmailFix },
  { id: 'errors', Demo: ErrorFix },
] as const

const openLinkedFix = (element: HTMLDetailsElement | null) => {
  if (element) {
    element.open = true
    element.scrollIntoView()
  }
}

export const Fixes: React.FC = () => {
  const { t } = useTranslation()
  const linkedId = useLocation().hash.slice(1)

  return (
    <section id="fixes" className={aboutStyles.section} aria-labelledby="about-fixes-heading">
      <div className={aboutStyles.sectionHeader}>
        <span className={aboutStyles.sectionEyebrow}>{t('about.sections.fixes')}</span>
        <h2 id="about-fixes-heading">{t('about.fixes.title')}</h2>
        <p className={aboutStyles.sectionIntro}>{t('about.fixes.intro')}</p>
      </div>
      <div className={styles.fixes}>
        {FIXES.map(({ id, Demo }, index) => (
          <details
            key={id}
            id={id}
            className={styles.fix}
            open={id === FIXES[0].id}
            ref={id === linkedId ? openLinkedFix : undefined}
          >
            <summary className={styles.fixSummary}>
              <span className={styles.fixIndex} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className={styles.fixTitle}>{t(`about.fixes.${id}.title`)}</span>
              <span className={styles.fixResult}>{t(`about.fixes.${id}.result`)}</span>
              <ChevronDown size={18} className={styles.fixChevron} aria-hidden="true" />
            </summary>
            <div className={styles.fixBody}>
              <div className={styles.fixText}>
                <p>{t(`about.fixes.${id}.problem`)}</p>
                <p>{t(`about.fixes.${id}.more`)}</p>
              </div>
              <Demo />
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
