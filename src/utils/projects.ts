// Titles are written as "Name: what it is", with a space before the colon in French.
export const splitTitle = (title: string) => {
  const [name, ...rest] = title.split(/\s?:\s/)

  return { name, text: rest.join(': ') }
}
