import { usePage } from '@hooks/usePage'
import type { AppLanguage } from '@localization/index'
import { useTranslation } from '@localization/localize'
import { getLocalizedPath } from '@routes/paths'
import { trackGaEvent } from '@utils/analytics'
import { writeStorage } from '@utils/storage'

// index.html reads this, to open the site in the language a visitor picked before.
const LANGUAGE_KEY = 'app-language'

export const useLanguageSwitch = () => {
  const { i18n } = useTranslation()
  const { path } = usePage()
  const currentLanguage: AppLanguage = i18n.resolvedLanguage === 'fr' ? 'fr' : 'en'
  const nextLanguage: AppLanguage = currentLanguage === 'fr' ? 'en' : 'fr'

  const rememberNextLanguage = () => {
    trackGaEvent('Language', 'language_switch_click', nextLanguage.toUpperCase())
    writeStorage(LANGUAGE_KEY, nextLanguage)
  }

  return {
    currentLanguage,
    nextLanguage,
    nextLanguagePath: getLocalizedPath(path, nextLanguage),
    rememberNextLanguage,
  }
}
