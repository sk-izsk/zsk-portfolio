import { getPortfolioFiles, mergePortfolioData, portfolioApi } from '@services/api'
import { commonData, portfolioData, translations } from '@tests/helpers/portfolioData'
import ky from 'ky'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('ky', () => ({ default: { get: vi.fn() } }))

describe('portfolio data', () => {
  beforeEach(() => vi.clearAllMocks())

  it.each(['en', 'fr'] as const)('loads and merges the files for %s', async (language) => {
    vi.mocked(ky.get).mockImplementation(
      (url) =>
        ({
          json: async () => (String(url).includes('common') ? commonData : translations[language]),
        }) as never,
    )

    expect(await portfolioApi.getPortfolioData(language)).toEqual(portfolioData[language])
    expect(vi.mocked(ky.get).mock.calls.map(([url]) => url)).toEqual(getPortfolioFiles(language))
  })

  // A page under /fr would look for a relative path in the wrong folder.
  it('asks for files from the root of the site', () => {
    getPortfolioFiles('fr').forEach((file) => expect(file).toMatch(/^\/portfolio-data-/))
  })

  it('leaves out a text that has no links and dates', () => {
    const [post] = translations.en.blog
    const merged = mergePortfolioData(commonData, {
      ...translations.en,
      blog: [post, { ...post, id: 9999 }],
    })

    expect(merged.blog.map(({ id }) => id)).toEqual([post.id])
  })

  it.each(['projects', 'blog', 'experience', 'education'] as const)(
    'has every entry of %s in both languages',
    (key) => {
      const getIds = (items: Array<{ id: number }>) => items.map(({ id }) => id)

      expect(getIds(translations.fr[key])).toEqual(getIds(translations.en[key]))
      expect(getIds(portfolioData.en[key])).toEqual(getIds(translations.en[key]))
      expect(getIds(commonData[`${key}Base` as const]).toSorted((a, b) => a - b)).toEqual(
        getIds(translations.en[key]).toSorted((a, b) => a - b),
      )
    },
  )

  it.each([
    ['projectKinds', 'projects'],
    ['blogKinds', 'blog'],
  ] as const)('has a name and a colour in %s for all of %s', (kindsKey, itemsKey) => {
    const kinds = commonData[kindsKey]
    const ids = kinds.map(({ id }) => id)

    expect(translations.en[kindsKey].map(({ id }) => id)).toEqual(ids)
    expect(translations.fr[kindsKey].map(({ id }) => id)).toEqual(ids)
    kinds.forEach(({ colour }) => expect([0, 1, 2, 3, 4, 5]).toContain(colour))
    portfolioData.en[itemsKey].forEach(({ kind }) => expect(ids).toContain(kind))
  })

  it('gives every project an address of its own', () => {
    const slugs = commonData.projectsBase.flatMap(({ slug, oldSlugs = [] }) => [slug, ...oldSlugs])

    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/))
    expect(new Set(slugs).size).toBe(slugs.length)
  })
})
