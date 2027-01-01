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

// Open the exhibit named by a direct link, including links from a project page.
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
    <section className={block} aria-labelledby="exhibits-heading">
      <h2 id="exhibits-heading">{t('about.fixes.title')}</h2>
      <p className={blockIntro}>{t('about.fixes.intro')}</p>
      <nav className={styles.contents} aria-label={t('about.fixes.contents')}>
        <ol>
          {FIXES.map(({ id }, index) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() =>
                  openLinkedFix(document.getElementById(id) as HTMLDetailsElement | null)
                }
              >
                <span className={styles.contentNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{t(`about.fixes.${id}.title`)}</span>
                <span className={styles.contentArrow} aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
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
              <span className={styles.fixTitle}>{t(`about.fixes.${id}.title`)}</span>
              <span className={styles.fixResult}>{t(`about.fixes.${id}.result`)}</span>
            </summary>
            <div className={styles.fixBody}>
              <div className={styles.fixText}>
                <p>{t(`about.fixes.${id}.problem`)}</p>
                <p>{t(`about.fixes.${id}.more`)}</p>
              </div>
              <div className={styles.demoFrame}>
                <Demo />
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
