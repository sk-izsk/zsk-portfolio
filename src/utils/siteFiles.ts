import type { PortfolioData } from '@app-types/portfolio'
import { getAllPaths, getLocalizedPath, getProjectPath, PAGES } from '@routes/paths'
import { getPageUrl, SITE_URL } from '@utils/structuredData'

const getSitemap = (data: PortfolioData) => {
  const urls = getAllPaths(data).flatMap((path) => {
    const links = (['en', 'fr'] as const).map((language) => ({
      language,
      url: getPageUrl(path, language),
    }))
    const alternates = links
      .map(
        ({ language, url }) => `<xhtml:link rel="alternate" hreflang="${language}" href="${url}"/>`,
      )
      .join('')

    return links.map(({ url }) => `  <url><loc>${url}</loc>${alternates}</url>`)
  })

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}

const getRobots = () => `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`

// The whole site as plain text, for AI tools (https://llmstxt.org).
const getLlmsText = ({
  personalInfo,
  contact,
  skills,
  experience,
  projects,
  blog,
}: PortfolioData) => {
  const toList = (items: string[]) => items.map((item) => `- ${item}`).join('\n')

  return `# ${personalInfo.name}

> ${personalInfo.title} in ${personalInfo.location.city}, ${personalInfo.location.country}. ${personalInfo.bio}

${personalInfo.detailedBio}

## Pages

${toList(PAGES.map(({ id, path }) => `[${id}](${getPageUrl(path, 'en')})`))}
- [In French](${getPageUrl('/', 'fr')})
- [Resume](${SITE_URL}${personalInfo.resume_link})

## Contact

- Email: ${contact.email}
${toList(Object.values(contact.social).map(({ label, url }) => `[${label}](${url})`))}

## Work

${experience
  .map(
    ({ company, position, from, to = 'now', description, highlights }) =>
      `### ${company}\n\n${position}, ${from} to ${to}. ${description}\n\n${toList(highlights)}`,
  )
  .join('\n\n')}

## Projects

${projects
  .map(({ slug, title, company, url, demo_link, excerpt, highlights, tags }) => {
    const page = getPageUrl(getProjectPath({ slug }), 'en')
    const links = [page, demo_link, url].filter(Boolean).join(' ')

    return `### ${title}${company ? ` (at ${company})` : ''}\n\n${excerpt} ${links}\n\n${toList(highlights)}\n- Built with ${tags.join(', ')}`
  })
  .join('\n\n')}

## Skills

${toList(skills.map(({ title, items }) => `${title}: ${items.join(', ')}`))}

## Blog posts

${toList(blog.map(({ title, url, excerpt }) => `[${title}](${url}): ${excerpt}`))}
`
}

// Netlify reads this. A project that got a new address can still be found at its old ones.
const getRedirects = ({ projects }: PortfolioData) =>
  projects
    .flatMap(({ slug, oldSlugs = [] }) =>
      oldSlugs.flatMap((oldSlug) =>
        (['en', 'fr'] as const).map((language) => {
          const [from, to] = [oldSlug, slug].map((end) =>
            getLocalizedPath(getProjectPath({ slug: end }), language),
          )

          return `${from} ${to} 301\n`
        }),
      ),
    )
    .join('')

export const getSiteFiles = (data: PortfolioData) => ({
  'sitemap.xml': getSitemap(data),
  'robots.txt': getRobots(),
  _redirects: getRedirects(data),
  'llms.txt': getLlmsText(data),
})
