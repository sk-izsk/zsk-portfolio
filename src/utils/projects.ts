import type { Project } from '@app-types/portfolio'

export type LockerSize = 'big' | 'wide' | 'single'

const WIDE_NAME_LENGTH = 14

const LOCKER_SPANS: Record<LockerSize, { columns: number; rows: number }> = {
  big: { columns: 2, rows: 2 },
  wide: { columns: 2, rows: 1 },
  single: { columns: 1, rows: 1 },
}

// Titles are written as "Name: what it is", with a space before the colon in French.
export const splitTitle = (title: string) => {
  const [name, ...rest] = title.split(/\s?:\s/)

  return { name, text: rest.join(': ') }
}

// The first two pieces of professional work get a double locker, the rest a wide one. A personal
// project gets a wide locker when its name is longer than 14 characters.
export const getLockerSize = (
  project: Pick<Project, 'kind' | 'title'>,
  workPosition: number,
): LockerSize => {
  if (project.kind === 'work') {
    return workPosition < 2 ? 'big' : 'wide'
  }

  return splitTitle(project.title).name.length > WIDE_NAME_LENGTH ? 'wide' : 'single'
}

// Professional work comes first; within each group the data order stays.
export const arrangeLockers = <Item extends Pick<Project, 'kind' | 'title'>>(projects: Item[]) => {
  const work = projects.filter((project) => project.kind === 'work')
  const own = projects.filter((project) => project.kind !== 'work')

  return [
    ...work.map((project, index) => ({ project, size: getLockerSize(project, index) })),
    ...own.map((project) => ({ project, size: getLockerSize(project, 0) })),
  ]
}

const lockerFits = (
  occupied: Set<string>,
  row: number,
  column: number,
  width: number,
  height: number,
) => {
  for (let offsetRow = 0; offsetRow < height; offsetRow += 1) {
    for (let offsetColumn = 0; offsetColumn < width; offsetColumn += 1) {
      if (occupied.has(`${row + offsetRow}:${column + offsetColumn}`)) {
        return false
      }
    }
  }

  return true
}

// Grid dense flow places each locker in the first free cells, in order. Empty lockers fill the
// remaining cells so the wall ends on a full row.
export const countLockerFillers = (sizes: LockerSize[], columns: number) => {
  if (sizes.length === 0) {
    return 0
  }

  const occupied = new Set<string>()
  let lastRow = 0

  for (const size of sizes) {
    const { columns: width, rows: height } = LOCKER_SPANS[size]
    let placed = false

    for (let row = 0; !placed; row += 1) {
      for (let column = 0; column <= columns - width; column += 1) {
        if (lockerFits(occupied, row, column, width, height)) {
          for (let offsetRow = 0; offsetRow < height; offsetRow += 1) {
            for (let offsetColumn = 0; offsetColumn < width; offsetColumn += 1) {
              occupied.add(`${row + offsetRow}:${column + offsetColumn}`)
            }
          }
          lastRow = Math.max(lastRow, row + height - 1)
          placed = true
          break
        }
      }
    }
  }

  return (lastRow + 1) * columns - occupied.size
}
