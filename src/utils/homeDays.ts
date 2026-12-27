import githubDays from '@assets/githubDays.json'

const DAY_MS = 24 * 60 * 60 * 1000

const FIRST_DAY = Date.parse(githubDays.startDate)
export const FIRST_YEAR = new Date(FIRST_DAY).getUTCFullYear()

// How busy each day was on GitHub, from 0 to 4. Runs to the end of the current year.
export const dayLevels = Array.from(githubDays.levels, Number)

// The last day the levels are known for. Everything after it is still to come.
export const lastDay = Math.round((Date.parse(githubDays.updatedOn) - FIRST_DAY) / DAY_MS)

// Quiet, active or busy: the words and colours a day gets.
export const getActivity = (level: number) => {
  if (!level) {
    return 'quiet'
  }

  return level > 2 ? 'busy' : 'active'
}

export const activeDayCount = dayLevels.filter(Boolean).length

export const getDate = (day: number) => new Date(FIRST_DAY + day * DAY_MS)

export const yearCount = getDate(dayLevels.length - 1).getUTCFullYear() - FIRST_YEAR + 1

export const getMonthIndex = (date: Date) =>
  (date.getUTCFullYear() - FIRST_YEAR) * 12 + date.getUTCMonth()

// The jobs named under the months. Shorter ones have no room there and are on the About page.
export const HOME_JOBS = [
  { id: 'fusion', from: '2018-01-01' },
  { id: 'guiker', from: '2019-07-01' },
  { id: 'swiftConnect', from: '2020-11-01' },
  { id: 'ownBuilds', from: '2026-03-01' },
] as const

export const getJobMonth = (from: string) => getMonthIndex(new Date(from))
