// The sheet number of each page, drawn in the nav, the page heading and the footer.
const SHEET_NUMBERS: Record<string, string> = {
  home: '01',
  about: '02',
  projects: '03',
  blog: '04',
  contact: '05',
}

export const getSheetNumber = (id?: string) => (id ? SHEET_NUMBERS[id] : undefined)
