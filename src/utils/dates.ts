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
