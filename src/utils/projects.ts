import type { Kind, Project } from '@app-types/portfolio'

export const getKindColour = (kinds: Kind[], id: string) =>
  kinds.find((kind) => kind.id === id)?.colour ?? 0

// The projects on the clothesline: professional work first, and otherwise in the order of the page.
export const getHungProjects = (projects: Project[]) =>
  projects
    .filter(({ print }) => print)
    .toSorted((left, right) => Number(!left.company) - Number(!right.company))

// Titles are written as "Name: what it is", with a space before the colon in French.
export const splitTitle = (title: string) => {
  const [name, ...rest] = title.split(/\s?:\s/)

  return { name, text: rest.join(': ') }
}

// "TL" for Test Lamp and "T" for Tubewise.
export const getInitials = (name: string) =>
  name
    .split(/[\s-]+/)
    .slice(0, 3)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
