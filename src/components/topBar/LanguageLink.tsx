import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useTranslation } from '@localization/localize'
import React from 'react'

interface LanguageLinkProps {
  className: string
}

// Named after the language it switches to. A plain link, because that is another address.
export const LanguageLink: React.FC<LanguageLinkProps> = ({ className }) => {
  const { t } = useTranslation()
  const { nextLanguage, nextLanguagePath, rememberNextLanguage } = useLanguageSwitch()

  return (
    <a
      className={className}
      href={nextLanguagePath}
      lang={nextLanguage}
      hrefLang={nextLanguage}
      onClick={rememberNextLanguage}
    >
      {t(`topBar.language.${nextLanguage}`)}
    </a>
  )
}
