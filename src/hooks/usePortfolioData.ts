import type { PortfolioData } from '@app-types/portfolio'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { getPortfolioQuery } from '@services/api'
import { useQuery } from '@tanstack/react-query'

const usePortfolioSection = <Section extends keyof PortfolioData>(section: Section) => {
  const { currentLanguage } = useLanguageSwitch()

  return useQuery({ ...getPortfolioQuery(currentLanguage), select: (data) => data[section] }).data
}

export const usePersonalInfo = () => usePortfolioSection('personalInfo')
export const useContactInfo = () => usePortfolioSection('contact')
export const useSkills = () => usePortfolioSection('skills')
export const useEducation = () => usePortfolioSection('education')
export const useExperience = () => usePortfolioSection('experience')
export const useServices = () => usePortfolioSection('services')
export const useImprovements = () => usePortfolioSection('improvements')
export const useProjects = () => usePortfolioSection('projects')
export const useProjectKinds = () => usePortfolioSection('projectKinds')
export const useBlogKinds = () => usePortfolioSection('blogKinds')
export const useBlogPosts = () => usePortfolioSection('blog')

export const usePortfolioStatus = () => {
  const { currentLanguage } = useLanguageSwitch()

  return useQuery(getPortfolioQuery(currentLanguage)).status
}
