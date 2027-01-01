import * as styles from '@components/topBar/topBar.css'
import { usePage } from '@hooks/usePage'
import { useTranslation } from '@localization/localize'
import { PAGES } from '@routes/paths'
import React from 'react'
import { Link } from 'react-router'

interface TopBarNavProps {
  className: string
  linkClassName: string
  onNavigate?: () => void
}

export const TopBarNav: React.FC<TopBarNavProps> = ({ className, linkClassName, onNavigate }) => {
  const { t } = useTranslation()
  const { id: activeId } = usePage()

  return (
    <nav className={className} aria-label={t('topBar.label')}>
      {PAGES.map(({ id, path }, index) => (
        <Link
          key={id}
          to={path}
          className={linkClassName}
          aria-current={id === activeId ? 'page' : undefined}
          onClick={onNavigate}
        >
          <span className={styles.navIndex} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span>{t(`topBar.nav.${id}`)}</span>
        </Link>
      ))}
    </nav>
  )
}
