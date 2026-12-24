const ROW = 'Ada Lovelace,ada@example.com,+1 514 555 0100,Floor 4,2026-01-01\n'
const ROWS_PER_FILE = 70_000
const FILE_COUNT = 20

// Reads a pile of made-up contact lists. Slow on purpose, so that its cost can be felt.
export const countRows = () => {
  const file = ROW.repeat(ROWS_PER_FILE)
  let count = 0

  for (let index = 0; index < FILE_COUNT; index += 1) {
    for (const row of file.split('\n')) {
      count += row.split(',').length > 1 ? 1 : 0
    }
  }

  return count
}
