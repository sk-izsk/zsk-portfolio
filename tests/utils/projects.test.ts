import { portfolioData } from '@tests/helpers/portfolioData'
import { splitTitle } from '@utils/projects'
import { describe, expect, it } from 'vitest'

describe('splitTitle', () => {
  it('splits English and French titles, and keeps a title without a second part', () => {
    expect(splitTitle('Tubewise: Playlists')).toEqual({ name: 'Tubewise', text: 'Playlists' })
    expect(splitTitle('Tubewise : des cours')).toEqual({ name: 'Tubewise', text: 'des cours' })
    expect(splitTitle('Portfolio Ask AI')).toEqual({ name: 'Portfolio Ask AI', text: '' })
  })
})

const files = import.meta.glob<string>('/public/images/prints/*.svg', {
  eager: true,
  import: 'default',
  query: '?raw',
})

describe('project drawings', () => {
  it('has every drawing the data asks for', () => {
    portfolioData.en.projects
      .filter(({ print }) => print && print !== 'letters')
      .forEach(({ print }) => {
        const svg = files[`/public/images/prints/${print}.svg`]

        // Firefox can't print a drawing that doesn't say how large it is.
        expect(svg).toMatch(/^<svg [^>]*width="\d+" height="\d+"/)
      })
  })
})
