import { footer, footerLinks, footerName, footerNote } from '@components/footer/footer.css'
import { useContactInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

export const Footer: React.FC = () => {
  const { t } = useTranslation()
  const contact = useContactInfo()

  return (
    <footer className={footer}>
      <span className={footerName}>{t('footer.invitation')}</span>
      {contact ? (
        <div className={footerLinks}>
          <a href={`mailto:${contact.email}`}>{t('common.links.email')}</a>
          {(['linkedin', 'github', 'blog'] as const).map((key) => (
            <a key={key} href={contact.social[key]?.url} target="_blank" rel="noopener">
              {t(`common.links.${key}`)}
            </a>
          ))}
        </div>
      ) : null}
      <span className={footerNote}>Montréal · QC</span>
    </footer>
  )
}
