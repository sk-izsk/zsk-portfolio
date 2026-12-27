import { aboutFr } from '@components/about/localization/fr'
import { askAiFr } from '@components/askAi/localization/fr'
import { blogFr } from '@components/blog/localization/fr'
import { commonFr } from '@components/common/localization/fr'
import { contactFr } from '@components/contact/localization/fr'
import { frameFr } from '@components/frame/localization/fr'
import { homeFr } from '@components/home/localization/fr'
import { projectsFr } from '@components/projects/localization/fr'
import { topBarFr } from '@components/topBar/localization/fr'

const notFoundFr = {
  title: 'Page introuvable',
  stamp: 'FEUILLE INTROUVABLE',
  description: 'Cette page n’existe pas, ou elle a été déplacée.',
  goHome: 'Aller à l’accueil',
}

export const fr = {
  about: aboutFr,
  askAi: askAiFr,
  blog: blogFr,
  common: commonFr,
  contact: contactFr,
  frame: frameFr,
  home: homeFr,
  notFound: notFoundFr,
  projects: projectsFr,
  topBar: topBarFr,
} as const
