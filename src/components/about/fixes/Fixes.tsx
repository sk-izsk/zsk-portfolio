import { EmailFix } from '@components/about/fixes/EmailFix'
import { ErrorFix } from '@components/about/fixes/ErrorFix'
import * as styles from '@components/about/fixes/fixes.css'
import { FormFix } from '@components/about/fixes/FormFix'
import { LibraryFix } from '@components/about/fixes/LibraryFix'
import { SessionFix } from '@components/about/fixes/SessionFix'
import { TableFix } from '@components/about/fixes/TableFix'
import { UploadFix } from '@components/about/fixes/UploadFix'
import { useTranslation } from '@localization/localize'
import { block, blockIntro } from '@styles/layout.css'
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

// Done on the page itself, because the prebuilt HTML can't know what comes after the # sign.
const openLinkedFix = (element: HTMLDetailsElement | null) => {
  if (element) {
    element.open = true
    element.scrollIntoView()
  }
}

// A project can link to its demo, for example with /about#library.
export const Fixes: React.FC = () => {
  const { t } = useTranslation()
  const linkedId = useLocation().hash.slice(1)

  return (
    <div className={block}>
      <h2>{t('about.fixes.title')}</h2>
      <p className={blockIntro}>{t('about.fixes.intro')}</p>
      <div className={styles.fixes}>
        {FIXES.map(({ id, Demo }) => (
          <details
            key={id}
            id={id}
            className={styles.fix}
            open={id === FIXES[0].id}
            ref={id === linkedId ? openLinkedFix : undefined}
          >
            <summary className={styles.fixSummary}>
              <span className={styles.fixDoor} aria-hidden="true" />
              <span className={styles.fixHeading}>
                <h3 className={styles.fixTitle}>{t(`about.fixes.${id}.title`)}</h3>
                <span className={styles.fixResult}>{t(`about.fixes.${id}.result`)}</span>
              </span>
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
    </div>
  )
}
