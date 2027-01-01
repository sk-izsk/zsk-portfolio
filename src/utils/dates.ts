import type { Period } from '@app-types/portfolio'
import type { AppLanguage } from '@localization/index'

// The day the site was built, not today: the page in the HTML and the one React draws must match.
const BUILD_MONTH = __APP_VERSION__.slice(0, 7)

const toMonthNumber = (month: string) => {
  const [year, monthOfYear] = month.split('-').map(Number)

  return year * 12 + monthOfYear
}

// Months are written as 2026-03, and both ends count.
export const countMonths = ({ from, to = BUILD_MONTH }: Period) =>
  Math.max(1, toMonthNumber(to) - toMonthNumber(from) + 1)

// Takes a month or a full date.
export const formatMonth = (date: string, language: AppLanguage) =>
  new Intl.DateTimeFormat(`${language}-CA`, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date.slice(0, 7)}-01`))

const DURATION_UNITS = {
  en: { year: ['year', 'years'], month: ['month', 'months'] },
  fr: { year: ['an', 'ans'], month: ['mois', 'mois'] },
} as const

// Whole years first, then the months left over: 65 months is 5 years, 5 months.
export const formatDuration = (months: number, language: AppLanguage) => {
  const units = DURATION_UNITS[language]
  const years = Math.floor(months / 12)
  const leftOverMonths = months % 12
  const parts: string[] = []

  if (years > 0) {
    parts.push(`${years} ${units.year[years === 1 ? 0 : 1]}`)
  }

  if (leftOverMonths > 0) {
    parts.push(`${leftOverMonths} ${units.month[leftOverMonths === 1 ? 0 : 1]}`)
  }

  return parts.join(', ')
}
