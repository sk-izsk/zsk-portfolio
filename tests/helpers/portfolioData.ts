import common from '../../public/portfolio-data-common.json'
import en from '../../public/portfolio-data-translations-en.json'
import fr from '../../public/portfolio-data-translations-fr.json'
import {
  mergePortfolioData,
  type PortfolioCommonData,
  type PortfolioTranslations,
} from '@services/api'

// The real data, so the tests also catch a broken entry in it.
export const commonData = common as PortfolioCommonData
export const translations: Record<'en' | 'fr', PortfolioTranslations> = { en, fr }

export const portfolioData = {
  en: mergePortfolioData(commonData, en),
  fr: mergePortfolioData(commonData, fr),
}
