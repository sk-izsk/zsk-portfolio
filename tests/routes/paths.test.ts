import { getLanguageFromPath, getLocalizedPath, getPageId } from '@routes/paths'
import { describe, expect, it } from 'vitest'

describe('language in the address', () => {
  it.each([
    ['/', 'en'],
    ['/about', 'en'],
    ['/french-press', 'en'],
    ['/fr', 'fr'],
    ['/fr/about', 'fr'],
  ])('reads %s as %s', (path, language) => {
    expect(getLanguageFromPath(path)).toBe(language)
  })

  it('writes the same page in the other language', () => {
    expect(getLocalizedPath('/', 'fr')).toBe('/fr')
    expect(getLocalizedPath('/about', 'fr')).toBe('/fr/about')
    expect(getLocalizedPath('/about', 'en')).toBe('/about')
  })
})

describe('getPageId', () => {
  it.each([
    ['/', 'home'],
    ['/projects', 'projects'],
    ['/projects/tubewise', 'projects'],
    ['/projects-old', undefined],
    ['/about/me', undefined],
  ])('finds the page of %s', (path, id) => {
    expect(getPageId(path)).toBe(id)
  })
})
