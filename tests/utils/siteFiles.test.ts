import { getProjectPath, PAGES } from '@routes/paths'
import { portfolioData } from '@tests/helpers/portfolioData'
import { getSiteFiles } from '@utils/siteFiles'
import { getStructuredData } from '@utils/structuredData'
import { describe, expect, it } from 'vitest'

describe('files for search engines', () => {
  const files = getSiteFiles(portfolioData.en)

  it('lists every page in both languages, each with a link to the other', () => {
    const sitemap = new DOMParser().parseFromString(files['sitemap.xml'], 'text/xml')
    const urls = [...sitemap.querySelectorAll('loc')].map((loc) => loc.textContent)

    expect(urls).toHaveLength((PAGES.length + portfolioData.en.projects.length) * 2)
    expect(urls).toContain('https://izsk.dev/fr/projects')
    expect(urls).toContain(`https://izsk.dev/fr/projects/${portfolioData.en.projects[0].slug}`)
    sitemap
      .querySelectorAll('url')
      .forEach((url) => expect(url.getElementsByTagName('xhtml:link')).toHaveLength(2))
  })

  it('points to the sitemap', () => {
    expect(files['robots.txt']).toContain('Sitemap: https://izsk.dev/sitemap.xml')
  })

  it('sends old addresses of a project to its new one, in both languages', () => {
    const [project] = portfolioData.en.projects
    const { _redirects: redirects } = getSiteFiles({
      ...portfolioData.en,
      projects: [{ ...project, slug: 'new', oldSlugs: ['old'] }],
    })

    expect(redirects).toBe(
      '/projects/old /projects/new 301\n/fr/projects/old /fr/projects/new 301\n',
    )
  })

  it('has every project and post in the plain text version, and no gaps', () => {
    const text = files['llms.txt']

    ;[...portfolioData.en.projects, ...portfolioData.en.blog].forEach(({ title }) =>
      expect(text).toContain(title),
    )
    expect(text).not.toContain('undefined')
  })
})

describe('getStructuredData', () => {
  it('describes the person on every page and the items on a list page', () => {
    const { '@graph': graph } = getStructuredData(
      { path: '/projects', title: 'Projets', language: 'fr' },
      portfolioData.fr,
    )

    expect(graph[1]).toMatchObject({ '@type': 'Person', name: portfolioData.fr.personalInfo.name })
    expect(graph[2]).toMatchObject({
      url: 'https://izsk.dev/fr/projects',
      inLanguage: 'fr',
      mainEntity: { numberOfItems: portfolioData.fr.projects.length },
    })
  })

  it('describes one project on its own page', () => {
    const [project] = portfolioData.en.projects
    const { '@graph': graph } = getStructuredData(
      { path: getProjectPath(project), title: project.title, language: 'en' },
      portfolioData.en,
    )

    expect(graph[2]).toMatchObject({ mainEntity: { '@type': 'CreativeWork', name: project.title } })
  })
})
