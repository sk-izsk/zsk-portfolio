import { splitTitle } from '@utils/projects'
import { describe, expect, it } from 'vitest'

describe('splitTitle', () => {
  it('splits English and French titles, and keeps a title without a second part', () => {
    expect(splitTitle('Tubewise: Playlists')).toEqual({ name: 'Tubewise', text: 'Playlists' })
    expect(splitTitle('Tubewise : des cours')).toEqual({ name: 'Tubewise', text: 'des cours' })
    expect(splitTitle('Portfolio Ask AI')).toEqual({ name: 'Portfolio Ask AI', text: '' })
  })
})
