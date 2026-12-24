import { resources } from '@localization/index'
import { getLanguageFromPath } from '@routes/paths'
import { defineLocalizeConfig, useAppTranslation as useTranslation } from 'zsk-react-i18n'

export const localizeConfig = defineLocalizeConfig({
  resources,
  // The address decides the language. There is no window while the pages are being built.
  defaultLanguage: typeof window === 'undefined' ? 'en' : getLanguageFromPath(location.pathname),
  fallbackLanguage: 'en',
  persistLanguage: false,
})

export { useTranslation }
