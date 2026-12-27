import { aboutEn } from '@components/about/localization/en'
import { askAiEn } from '@components/askAi/localization/en'
import { blogEn } from '@components/blog/localization/en'
import { commonEn } from '@components/common/localization/en'
import { contactEn } from '@components/contact/localization/en'
import { frameEn } from '@components/frame/localization/en'
import { homeEn } from '@components/home/localization/en'
import { projectsEn } from '@components/projects/localization/en'
import { topBarEn } from '@components/topBar/localization/en'

const notFoundEn = {
  title: 'Page not found',
  stamp: 'SHEET NOT FOUND',
  description: 'This page doesn’t exist, or it has moved.',
  goHome: 'Go to the home page',
}

export const en = {
  about: aboutEn,
  askAi: askAiEn,
  blog: blogEn,
  common: commonEn,
  contact: contactEn,
  frame: frameEn,
  home: homeEn,
  notFound: notFoundEn,
  projects: projectsEn,
  topBar: topBarEn,
} as const
