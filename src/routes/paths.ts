import type { PortfolioData, Project } from '@app-types/portfolio'
import type { AppLanguage } from '@localization/index'

export const PAGES = [
  { id: 'home', path: '/' },
  { id: 'about', path: '/about' },
  { id: 'projects', path: '/projects' },
  { id: 'blog', path: '/blog' },
  { id: 'contact', path: '/contact' },
] as const

const PROJECTS_PATH = '/projects'

export const getProjectPath = ({ slug }: Pick<Project, 'slug'>) => `${PROJECTS_PATH}/${slug}`

// Every address of the site, for the prebuilt pages and the sitemap.
export const getAllPaths = ({ projects }: Pick<PortfolioData, 'projects'>) => [
  ...PAGES.map(({ path }) => path),
  ...projects.map(getProjectPath),
]

// The page an address belongs to. A project belongs to Projects.
export const getPageId = (path: string) =>
  PAGES.find((page) =>
    page.path === PROJECTS_PATH ? `${path}/`.startsWith(`${page.path}/`) : page.path === path,
  )?.id

const FRENCH_BASE = '/fr'

// French has its own addresses, because a search engine only knows a language it has a link to.
export const getLanguageBase = (language: AppLanguage) => (language === 'fr' ? FRENCH_BASE : '/')

export const getLanguageFromPath = (pathname: string): AppLanguage =>
  pathname === FRENCH_BASE || pathname.startsWith(`${FRENCH_BASE}/`) ? 'fr' : 'en'

// Takes a path as the router knows it, without the language.
export const getLocalizedPath = (path: string, language: AppLanguage) => {
  if (language === 'en') {
    return path
  }

  return path === '/' ? FRENCH_BASE : `${FRENCH_BASE}${path}`
}
