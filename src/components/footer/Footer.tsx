import * as styles from '@components/footer/footer.css'
import { useContactInfo, usePersonalInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { PAGES } from '@routes/paths'
import React from 'react'
import { Link } from 'react-router'

export const Footer: React.FC = () => {
  const { t } = useTranslation()
  const contact = useContactInfo()
  const personalInfo = usePersonalInfo()

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.brandBlock}>
          <span className={styles.footerName}>
            {personalInfo?.name ?? 'Shaikh Zeeshan Murshed'}
          </span>
          <p className={styles.footerMeta}>
            {personalInfo
              ? `${personalInfo.title} · ${personalInfo.location.city}, ${personalInfo.location.country}`
              : 'Montréal, Canada'}
          </p>
          {personalInfo ? (
            <p className={styles.footerMeta}>{t('common.footer.availability')}</p>
          ) : null}
        </div>

        <div>
          <p className={styles.footerColTitle}>{t('common.footer.pages')}</p>
          <ul className={styles.footerList}>
            {PAGES.map(({ id, path }) => (
              <li key={id}>
                <Link className={styles.footerLink} to={path}>
                  {t(`topBar.nav.${id}`)}
                </Link>
              </li>
            ))}
            {personalInfo ? (
              <li>
                <a
                  className={styles.footerLink}
                  href={personalInfo.resume_link}
                  target="_blank"
                  rel="noopener"
                >
                  {t('common.footer.resume')}
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <div>
          <p className={styles.footerColTitle}>{t('common.footer.connect')}</p>
          {contact ? (
            <ul className={styles.footerList}>
              <li>
                <a className={styles.footerLink} href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </li>
              {(['linkedin', 'github', 'blog'] as const).map((key) =>
                contact.social[key] ? (
                  <li key={key}>
                    <a
                      className={styles.footerLink}
                      href={contact.social[key].url}
                      target="_blank"
                      rel="noopener"
                    >
                      {t(`common.links.${key}`)}
                    </a>
                  </li>
                ) : null,
              )}
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
