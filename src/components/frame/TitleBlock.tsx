import * as styles from '@components/frame/frame.css'
import { getSheetNumber } from '@components/frame/sheets'
import { usePage } from '@hooks/usePage'
import { useContactInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

// The footer, drawn like the title block in the corner of an engineering sheet.
export const TitleBlock: React.FC = () => {
  const { t } = useTranslation()
  const { id } = usePage()
  const contact = useContactInfo()
  const number = getSheetNumber(id)

  return (
    <footer className={styles.titleBlock}>
      <div className={styles.titleCell}>
        <span className={styles.titleCellLabel}>{t('frame.sheet')}</span>
        <span className={styles.titleCellValue}>
          {number ? `${number} — ${t(`topBar.nav.${id}`)}` : '—'}
        </span>
      </div>
      <div className={styles.titleCell}>
        <span className={styles.titleCellLabel}>{t('frame.drawnBy')}</span>
        <span className={styles.titleCellValue}>Shaikh Zeeshan Murshed, Montréal</span>
      </div>
      <div className={styles.titleCell}>
        <span className={styles.titleCellLabel}>{t('frame.links')}</span>
        {contact ? (
          <span className={styles.titleCellLinks}>
            <a className={styles.titleLink} href={`mailto:${contact.email}`}>
              {t('common.links.email')}
            </a>
            {(['linkedin', 'github', 'blog'] as const).map((key) => (
              <a
                key={key}
                className={styles.titleLink}
                href={contact.social[key]?.url}
                target="_blank"
                rel="noopener"
              >
                {t(`common.links.${key}`)}
              </a>
            ))}
          </span>
        ) : null}
      </div>
    </footer>
  )
}
