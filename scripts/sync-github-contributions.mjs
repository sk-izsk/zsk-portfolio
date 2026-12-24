import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

// The Home page draws one dot per day from this file. GitHub's public calendar shows how busy a
// day was as a level from 0 to 4 and not as a count, so a level is all that is stored.
const outputFile = path.join(import.meta.dirname, '..', 'src', 'assets', 'githubDays.json')
const username = 'sk-izsk'
const startYear = 2018
const dayInMs = 24 * 60 * 60 * 1000

const getYearStart = (year) => Date.UTC(year, 0, 1)
const getDayCount = (year) => (getYearStart(year + 1) - getYearStart(year)) / dayInMs

const fetchYearLevels = async (year) => {
  const response = await fetch(
    `https://github.com/users/${username}/contributions?to=${year}-12-31`,
  )

  if (!response.ok) {
    throw new Error(`GitHub answered ${response.status}`)
  }

  const html = await response.text()
  const levels = Array(getDayCount(year)).fill('0')
  let found = 0

  for (const [, date, level] of html.matchAll(/data-date="([^"]+)"[^>]*data-level="([0-4])"/g)) {
    if (date.startsWith(`${year}-`)) {
      levels[(Date.parse(date) - getYearStart(year)) / dayInMs] = level
      found += 1
    }
  }

  // A page without a calendar would otherwise wipe out a whole year.
  if (!found) {
    throw new Error('GitHub sent a page without a calendar')
  }

  return levels.join('')
}

const readSavedDays = async () => {
  try {
    return JSON.parse(await readFile(outputFile, 'utf8'))
  } catch {
    return { levels: '' }
  }
}

const main = async () => {
  const saved = await readSavedDays()
  const currentYear = new Date().getUTCFullYear()
  let levels = ''
  let updatedOn = new Date().toISOString().slice(0, 10)

  for (let year = startYear; year <= currentYear; year += 1) {
    const savedYear = saved.levels.slice(levels.length, levels.length + getDayCount(year))

    try {
      levels += await fetchYearLevels(year)
    } catch (error) {
      const isSaved = savedYear.length === getDayCount(year)

      console.warn(`Kept the saved days of ${year}: ${error.message}`)

      if (!isSaved && year < currentYear) {
        throw error
      }

      // Days nobody could check must not look like quiet ones, so the picture stops earlier.
      if (year === currentYear) {
        updatedOn = isSaved ? saved.updatedOn : `${year - 1}-12-31`
      }

      levels += isSaved ? savedYear : ''
    }
  }

  await writeFile(
    outputFile,
    `${JSON.stringify({ startDate: `${startYear}-01-01`, updatedOn, levels }, null, 2)}\n`,
  )
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
