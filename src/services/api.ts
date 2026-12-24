import type { Kind, PortfolioData } from '@app-types/portfolio'
import type { AppLanguage } from '@localization/index'
import { queryOptions } from '@tanstack/react-query'
import ky from 'ky'

type Item<Key extends 'projects' | 'blog' | 'experience' | 'education'> = PortfolioData[Key][number]

// What stays the same in every language: links, dates and technology names.
export interface PortfolioCommonData {
  personalInfo: Pick<
    PortfolioData['personalInfo'],
    'resume_link' | 'location' | 'availability' | 'preferredLocation'
  >
  contact: PortfolioData['contact']
  projectKinds: Array<Omit<Kind, 'name'>>
  blogKinds: Array<Omit<Kind, 'name'>>
  projectsBase: Array<
    Pick<
      Item<'projects'>,
      | 'id'
      | 'slug'
      | 'oldSlugs'
      | 'print'
      | 'url'
      | 'demo_link'
      | 'about_demo'
      | 'company'
      | 'kind'
      | 'category'
      | 'tags'
      | 'publishDate'
    >
  >
  blogBase: Array<Pick<Item<'blog'>, 'id' | 'url' | 'kind' | 'category' | 'tags' | 'publishDate'>>
  experienceBase: Array<Pick<Item<'experience'>, 'id' | 'from' | 'to'>>
  educationBase: Array<Pick<Item<'education'>, 'id' | 'from' | 'to'>>
}

export interface PortfolioTranslations {
  personalInfo: Omit<PortfolioData['personalInfo'], keyof PortfolioCommonData['personalInfo']>
  skills: PortfolioData['skills']
  services: PortfolioData['services']
  improvements: PortfolioData['improvements']
  education: Array<Omit<Item<'education'>, 'from' | 'to'>>
  experience: Array<Omit<Item<'experience'>, 'from' | 'to'>>
  projectKinds: Array<Omit<Kind, 'colour'>>
  blogKinds: Array<Omit<Kind, 'colour'>>
  projects: Array<
    Pick<Item<'projects'>, 'id' | 'title' | 'excerpt' | 'shortDescription' | 'highlights'>
  >
  blog: Array<Pick<Item<'blog'>, 'id' | 'title' | 'excerpt' | 'shortDescription' | 'highlights'>>
}

// Joins each text to its links and dates, in the order of the texts. A text without a base is
// left out, because it would have nothing to link to.
const mergeById = <Base extends { id: number | string }, Text extends { id: Base['id'] }>(
  bases: Base[],
  texts: Text[],
): Array<Base & Text> => {
  const baseById = new Map(bases.map((base) => [base.id, base]))

  return texts.flatMap((text) => {
    const base = baseById.get(text.id)
    return base ? [{ ...base, ...text }] : []
  })
}

export const mergePortfolioData = (
  common: PortfolioCommonData,
  translations: PortfolioTranslations,
): PortfolioData => ({
  personalInfo: { ...common.personalInfo, ...translations.personalInfo },
  contact: common.contact,
  skills: translations.skills,
  services: translations.services,
  improvements: translations.improvements,
  education: mergeById(common.educationBase, translations.education),
  experience: mergeById(common.experienceBase, translations.experience),
  projectKinds: mergeById(common.projectKinds, translations.projectKinds),
  blogKinds: mergeById(common.blogKinds, translations.blogKinds),
  projects: mergeById(common.projectsBase, translations.projects),
  blog: mergeById(common.blogBase, translations.blog),
})

// The version keeps a cached copy from an earlier release out.
const getPortfolioFile = (name: string) => `/portfolio-data-${name}.json?v=${__APP_VERSION__}`

export const getPortfolioFiles = (language: AppLanguage) => [
  getPortfolioFile('common'),
  getPortfolioFile(`translations-${language}`),
]

export const portfolioApi = {
  getPortfolioData: async (language: AppLanguage): Promise<PortfolioData> => {
    const [commonFile, translationsFile] = getPortfolioFiles(language)
    const [common, translations] = await Promise.all([
      ky.get(commonFile).json<PortfolioCommonData>(),
      ky.get(translationsFile).json<PortfolioTranslations>(),
    ])

    return mergePortfolioData(common, translations)
  },
}

// Vite streams through a same-origin dev proxy; production bypasses Netlify's buffering rewrite.
export const askAiDirectBaseUrl = import.meta.env.DEV
  ? '/api/ask-ai'
  : (import.meta.env.VITE_ASK_AI_STREAM_URL || 'https://zsk-ai-resume-api.onrender.com').replace(
      /\/$/,
      '',
    )

export interface AskAiUsage {
  rate_limit_enabled?: boolean
  remaining: number
  reset_in_seconds: number
  allowed: boolean
}

// Reads the visitor's remaining requests without using one, allowing time for a cold start.
export const askAiUsageApi = async (): Promise<AskAiUsage> =>
  ky.get(`${askAiDirectBaseUrl}/usage`, { timeout: 60000 }).json<AskAiUsage>()

export const getPortfolioQuery = (language: AppLanguage) =>
  queryOptions({
    queryKey: ['portfolio-data', language],
    queryFn: () => portfolioApi.getPortfolioData(language),
  })

export const queryKeys = {
  askAiUsage: () => ['ask-ai-usage'] as const,
}
