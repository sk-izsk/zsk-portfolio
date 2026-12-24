import { portfolioData } from '@tests/helpers/portfolioData'
import { getHungProjects, getInitials, splitTitle } from '@utils/projects'
import { describe, expect, it } from 'vitest'

describe('splitTitle', () => {
  it('splits English and French titles, and keeps a title without a second part', () => {
    expect(splitTitle('Tubewise: Playlists')).toEqual({ name: 'Tubewise', text: 'Playlists' })
    expect(splitTitle('Tubewise : des cours')).toEqual({ name: 'Tubewise', text: 'des cours' })
    expect(splitTitle('Portfolio Ask AI')).toEqual({ name: 'Portfolio Ask AI', text: '' })
  })
})

describe('getInitials', () => {
  it('takes the first letters of a name', () => {
    expect(getInitials('Test Lamp')).toBe('TL')
    expect(getInitials('Tubewise')).toBe('T')
    expect(getInitials('zsk-use-sound')).toBe('ZUS')
  })
})

const files = import.meta.glob<string>('/public/images/prints/*.svg', {
  eager: true,
  import: 'default',
  query: '?raw',
})

describe('the clothesline', () => {
  it('shows work before personal projects, wherever they are in the data', () => {
    const [project] = portfolioData.en.projects
    const own = { ...project, id: 1, company: undefined, print: 'letters' }
    const work = { ...project, id: 2, company: 'SwiftConnect', print: 'letters' }
    const notHung = { ...project, id: 3, print: undefined }

    expect(getHungProjects([own, notHung, work]).map(({ id }) => id)).toEqual([2, 1])
  })

  it('has every drawing the data asks for', () => {
    getHungProjects(portfolioData.en.projects)
      .filter(({ print }) => print !== 'letters')
      .forEach(({ print }) => {
        const svg = files[`/public/images/prints/${print}.svg`]

        // Firefox can't print a drawing that doesn't say how large it is.
        expect(svg).toMatch(/^<svg [^>]*width="\d+" height="\d+"/)
      })
  })
})
