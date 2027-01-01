import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useTranslation } from '@localization/localize'
import React from 'react'

interface LanguageLinkProps {
  className: string
  compact?: boolean
}

// Named after the language it switches to. A plain link, because each language has its own URL.
export const LanguageLink: React.FC<LanguageLinkProps> = ({ className, compact = false }) => {
  const { t } = useTranslation()
  const { nextLanguage, nextLanguagePath, rememberNextLanguage } = useLanguageSwitch()
  const label = t(`topBar.language.${nextLanguage}`)

  return (
    <a
      className={className}
      href={nextLanguagePath}
      lang={nextLanguage}
      hrefLang={nextLanguage}
      aria-label={compact ? label : undefined}
      onClick={rememberNextLanguage}
    >
      {compact ? nextLanguage.toUpperCase() : label}
    </a>
  )
}
