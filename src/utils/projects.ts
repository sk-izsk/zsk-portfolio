import type { Kind } from '@app-types/portfolio'

export const getKindColour = (kinds: Kind[], id: string) =>
  kinds.find((kind) => kind.id === id)?.colour ?? 0

// Titles are written as "Name: what it is", with a space before the colon in French.
export const splitTitle = (title: string) => {
  const [name, ...rest] = title.split(/\s?:\s/)

  return { name, text: rest.join(': ') }
}
