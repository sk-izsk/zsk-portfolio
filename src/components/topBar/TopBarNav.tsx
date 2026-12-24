import { usePage } from '@hooks/usePage'
import { useTranslation } from '@localization/localize'
import { PAGES } from '@routes/paths'
import React from 'react'
import { Link } from 'react-router'

interface TopBarNavProps {
  className: string
  linkClassName: string
  // The desktop row leaves Home out, because the name beside it already goes there.
  hasHome: boolean
  onNavigate?: () => void
}

export const TopBarNav: React.FC<TopBarNavProps> = ({
  className,
  linkClassName,
  hasHome,
  onNavigate,
}) => {
  const { t } = useTranslation()
  const { id: activeId } = usePage()

  return (
    <nav className={className} aria-label={t('topBar.label')}>
      {PAGES.filter(({ id }) => hasHome || id !== 'home').map(({ id, path }) => (
        <Link
          key={id}
          to={path}
          className={linkClassName}
          aria-current={id === activeId ? 'page' : undefined}
          onClick={onNavigate}
        >
          {t(`topBar.nav.${id}`)}
        </Link>
      ))}
    </nav>
  )
}
