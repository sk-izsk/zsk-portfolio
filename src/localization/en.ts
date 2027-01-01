import { aboutEn } from '@components/about/localization/en'
import { askAiEn } from '@components/askAi/localization/en'
import { blogEn } from '@components/blog/localization/en'
import { commonEn } from '@components/common/localization/en'
import { contactEn } from '@components/contact/localization/en'
import { homeEn } from '@components/home/localization/en'
import { projectsEn } from '@components/projects/localization/en'
import { topBarEn } from '@components/topBar/localization/en'

const notFoundEn = {
  title: "This door doesn't open",
  description: 'The page behind it has moved, or the address has a typo.',
  goHome: 'Go home',
  goProjects: 'See the projects',
}

export const en = {
  about: aboutEn,
  askAi: askAiEn,
  blog: blogEn,
  common: commonEn,
  contact: contactEn,
  home: homeEn,
  notFound: notFoundEn,
  projects: projectsEn,
  topBar: topBarEn,
} as const
