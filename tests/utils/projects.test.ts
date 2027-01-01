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

describe('getHungProjects', () => {
  it('orders professional work before personal projects', () => {
    const [project] = portfolioData.en.projects
    const own = { ...project, id: 1, company: undefined, print: 'letters' }
    const work = { ...project, id: 2, company: 'SwiftConnect', print: 'letters' }
    const notFeatured = { ...project, id: 3, print: undefined }

    expect(getHungProjects([own, notFeatured, work]).map(({ id }) => id)).toEqual([2, 1])
  })
})
