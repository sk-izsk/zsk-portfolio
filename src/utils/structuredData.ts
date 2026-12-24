import type { PortfolioData, Project } from '@app-types/portfolio'
import type { AppLanguage } from '@localization/index'
import { getLocalizedPath, getProjectPath } from '@routes/paths'

export const SITE_URL = 'https://izsk.dev'
export const SITE_NAME = 'Shaikh Zeeshan Murshed'
export const SHARE_IMAGE = `${SITE_URL}/images/share.jpg`

const PERSON_ID = `${SITE_URL}/#person`

export const getPageUrl = (path: string, language: AppLanguage) =>
  `${SITE_URL}${getLocalizedPath(path, language)}`

// Facts about the person, in the vocabulary search engines and AI tools share (schema.org).
const getPerson = ({ personalInfo, contact, skills }: PortfolioData) => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: personalInfo.name,
  jobTitle: personalInfo.title,
  description: personalInfo.bio,
  url: SITE_URL,
  image: SHARE_IMAGE,
  email: `mailto:${contact.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: personalInfo.location.city,
    addressCountry: personalInfo.location.country,
  },
  sameAs: Object.values(contact.social)
    .map((link) => link.url)
    .filter((url) => url !== SITE_URL),
  knowsAbout: skills.flatMap((group) => group.items),
})

const toList = <Item>(items: Item[], toSchema: (item: Item) => object) => ({
  '@type': 'ItemList',
  numberOfItems: items.length,
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: toSchema(item),
  })),
})

const toCreativeWork = (project: Project, language: AppLanguage) => ({
  '@type': 'CreativeWork',
  name: project.title,
  description: project.excerpt,
  keywords: project.tags.join(', '),
  creator: { '@id': PERSON_ID },
  url: getPageUrl(getProjectPath(project), language),
  sameAs: [project.demo_link, project.url].filter(Boolean),
  sourceOrganization: project.company && {
    '@type': 'Organization',
    name: project.company,
  },
})

const getContent = (path: string, language: AppLanguage, data: PortfolioData) => {
  const project = data.projects.find((item) => getProjectPath(item) === path)

  if (project) {
    return { '@type': 'WebPage', mainEntity: toCreativeWork(project, language) }
  }

  if (path === '/projects') {
    return {
      '@type': 'CollectionPage',
      mainEntity: toList(data.projects, (item) => toCreativeWork(item, language)),
    }
  }

  if (path === '/blog') {
    return {
      '@type': 'CollectionPage',
      mainEntity: toList(data.blog, (post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        keywords: post.tags.join(', '),
        datePublished: post.publishDate,
        author: { '@id': PERSON_ID },
        url: post.url,
      })),
    }
  }

  return {
    '@type': path === '/contact' ? 'ContactPage' : 'ProfilePage',
    mainEntity: { '@id': PERSON_ID },
  }
}

export const getStructuredData = (
  { path, title, language }: { path: string; title: string; language: AppLanguage },
  data: PortfolioData,
) => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME },
    getPerson(data),
    {
      ...getContent(path, language, data),
      '@id': getPageUrl(path, language),
      url: getPageUrl(path, language),
      name: title,
      inLanguage: language,
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  ],
})
