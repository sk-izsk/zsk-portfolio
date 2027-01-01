import { aboutFr } from '@components/about/localization/fr'
import { askAiFr } from '@components/askAi/localization/fr'
import { blogFr } from '@components/blog/localization/fr'
import { commonFr } from '@components/common/localization/fr'
import { contactFr } from '@components/contact/localization/fr'
import { homeFr } from '@components/home/localization/fr'
import { projectsFr } from '@components/projects/localization/fr'
import { topBarFr } from '@components/topBar/localization/fr'

const notFoundFr = {
  title: 'Cette porte ne s’ouvre pas',
  description: 'La page derrière a déménagé, ou l’adresse contient une faute de frappe.',
  goHome: 'Aller à l’accueil',
  goProjects: 'Voir les projets',
}

export const fr = {
  about: aboutFr,
  askAi: askAiFr,
  blog: blogFr,
  common: commonFr,
  contact: contactFr,
  home: homeFr,
  notFound: notFoundFr,
  projects: projectsFr,
  topBar: topBarFr,
} as const
