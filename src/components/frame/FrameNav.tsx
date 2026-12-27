import * as styles from '@components/frame/frame.css'
import { getSheetNumber } from '@components/frame/sheets'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { usePage } from '@hooks/usePage'
import { useTranslation } from '@localization/localize'
import { PAGES } from '@routes/paths'
import React from 'react'
import { Link } from 'react-router'

// The rail of numbered sheets on the left. On phones it becomes a top bar.
export const FrameNav: React.FC = () => {
  const { t } = useTranslation()
  const { id: activeId } = usePage()
  const { nextLanguage, nextLanguagePath, rememberNextLanguage } = useLanguageSwitch()

  return (
    <header className={styles.rail}>
      <Link to="/" className={styles.name}>
        <span className={styles.nameMark} aria-hidden="true">
          +
        </span>{' '}
        Zeeshan Murshed
      </Link>
      <nav className={styles.nav} aria-label={t('frame.navLabel')}>
        {PAGES.map(({ id, path }) => {
          const number = getSheetNumber(id)
          return (
            <Link
              key={id}
              to={path}
              className={`${styles.navLink} ${id === activeId ? styles.navCurrent : ''}`}
              aria-current={id === activeId ? 'page' : undefined}
            >
              {number ? (
                <span className={styles.navNumber} aria-hidden="true">
                  {number}
                </span>
              ) : null}
              {t(`topBar.nav.${id}`)}
            </Link>
          )
        })}
      </nav>
      <div className={styles.railFoot}>
        <span aria-hidden="true">Montréal, QC</span>
        <a
          className={styles.languageLink}
          href={nextLanguagePath}
          lang={nextLanguage}
          hrefLang={nextLanguage}
          onClick={rememberNextLanguage}
          aria-label={t(`frame.language.${nextLanguage}`)}
        >
          {nextLanguage.toUpperCase()}
        </a>
      </div>
    </header>
  )
}
