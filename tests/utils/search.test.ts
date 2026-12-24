import { filterBySearch } from '@utils/search'
import { describe, expect, it } from 'vitest'

const item = (title: string, tags: string[] = [], company?: string) => ({
  title,
  category: 'Frontend',
  company,
  tags,
})

describe('filterBySearch', () => {
  const items = [
    item('Tubewise', ['React', 'Redis']),
    item('Z-Graph', ['Canvas']),
    item('Online leases', [], 'Guiker'),
  ]
  const search = (query: string) => filterBySearch(items, query).map(({ title }) => title)

  it('returns the same list for a blank query', () => {
    expect(filterBySearch(items, '   ')).toBe(items)
  })

  it('needs every word to match, across fields and case', () => {
    expect(search('redis TUBE')).toEqual(['Tubewise'])
    expect(search('frontend canvas')).toEqual(['Z-Graph'])
    expect(search('redis canvas')).toEqual([])
  })

  it('finds professional work by its company', () => {
    expect(search('guiker')).toEqual(['Online leases'])
  })
})
