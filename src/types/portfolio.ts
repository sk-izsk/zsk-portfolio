// Types for portfolio data structure

interface PersonalInfo {
  name: string
  title: string
  profession: string
  intro: string
  bio: string
  detailedBio: string
  resume_link: string
  location: {
    city: string
    country: string
  }
  availability: string[]
  preferredLocation?: string[]
}

interface SocialLink {
  label: string
  url: string
}

interface ContactInfo {
  email: string
  social: Record<string, SocialLink>
}

interface SkillGroup {
  id: string
  title: string
  items: string[]
}

// Months are written as 2026-03. A period without an end is still going on.
export interface Period {
  from: string
  to?: string
}

interface Education extends Period {
  id: number
  degree: string
  description: string
}

export interface Experience extends Period {
  id: number
  company: string
  position: string
  summary: string[]
  description: string
  highlights: string[]
}

interface Service {
  id: number
  title: string
  description: string
}

interface Improvement {
  id: number
  problem: string
  before: string
  now: string
}

// A choice in the filter above the blocks.
export interface Kind {
  id: string
  name: string
  // One of the six block colours of the theme, from 0 to 5.
  colour: number
}

interface Entry {
  id: number
  title: string
  // The `id` of a kind.
  kind: string
  excerpt: string
  shortDescription?: string
  highlights: string[]
  category: string
  tags: string[]
}

export interface Project extends Entry {
  // The end of its address: /projects/access-management.
  slug: string
  // Addresses it had before. They lead to the one it has now.
  oldSlugs?: string[]
  // Hangs it on the clothesline, with this drawing from public/images/prints or its letters.
  print?: string
  // Set on professional work, which has no public link.
  company?: string
  url?: string
  demo_link?: string
  // The problem on the About page that shows this work.
  about_demo?: string
  publishDate?: string
}

export interface BlogPost extends Entry {
  url: string
  publishDate: string
}

export interface PortfolioData {
  personalInfo: PersonalInfo
  contact: ContactInfo
  skills: SkillGroup[]
  education: Education[]
  experience: Experience[]
  services: Service[]
  improvements: Improvement[]
  projectKinds: Kind[]
  blogKinds: Kind[]
  projects: Project[]
  blog: BlogPost[]
}
