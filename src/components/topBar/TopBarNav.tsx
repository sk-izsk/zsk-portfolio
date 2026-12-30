import { usePage } from '@hooks/usePage'
import { useMarkGlide } from '@hooks/useMarkGlide'
import { useTranslation } from '@localization/localize'
import { PAGES } from '@routes/paths'
import React, { useRef } from 'react'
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
  const navRef = useRef<HTMLElement>(null)
  useMarkGlide(navRef, activeId)

  return (
    <nav ref={navRef} className={className} aria-label={t('topBar.label')}>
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
