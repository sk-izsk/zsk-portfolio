import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const readJson = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'))

const common = readJson('public/portfolio-data-common.json')
const en = readJson('public/portfolio-data-translations-en.json')

const byId = (items) => new Map(items.map((item) => [item.id, item]))

const projectBase = byId(common.projectsBase)
const blogBase = byId(common.blogBase)
const experienceBase = byId(common.experienceBase)
const educationBase = byId(common.educationBase)

const monthFormat = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
const toMonth = (month) => monthFormat.format(new Date(`${month}-01T00:00:00Z`))
const toDuration = (base) =>
  base ? `${toMonth(base.from)} - ${base.to ? toMonth(base.to) : 'Present'}` : ''

const aiProfile = {
  identity: {
    name: en.personalInfo.name,
    title: en.personalInfo.title,
    profession: en.personalInfo.profession,
    location: common.personalInfo.location,
    preferredLocation: common.personalInfo.preferredLocation,
    availability: common.personalInfo.availability,
    resume: common.personalInfo.resume_link,
  },
  summary: {
    short: en.personalInfo.bio,
    detailed: en.personalInfo.detailedBio,
  },
  contact: common.contact,
  skills: {
    technical: en.skills.flatMap((group) => group.items.map((name) => ({ name }))),
    categories: Object.fromEntries(en.skills.map((group) => [group.title, group.items])),
  },
  education: en.education.map((item) => ({
    degree: item.degree,
    duration: toDuration(educationBase.get(item.id)),
    description: item.description,
  })),
  experience: en.experience.map((item) => ({
    company: item.company,
    position: item.position,
    duration: toDuration(experienceBase.get(item.id)),
    description: item.description,
    highlights: item.highlights,
  })),
  services: en.services,
  projects: en.projects.map((item) => {
    const base = projectBase.get(item.id)
    return {
      title: item.title,
      company: base?.company,
      url: base?.url ?? '',
      demo: base?.demo_link ?? '',
      category: base?.category ?? '',
      tags: base?.tags ?? [],
      publishDate: base?.publishDate ?? '',
      excerpt: item.excerpt,
      description: item.shortDescription ?? item.excerpt,
      highlights: item.highlights,
    }
  }),
  blog: en.blog.map((item) => {
    const base = blogBase.get(item.id)
    return {
      title: item.title,
      url: base?.url ?? '',
      category: base?.category ?? '',
      tags: base?.tags ?? [],
      publishDate: base?.publishDate ?? '',
      excerpt: item.excerpt,
      description: item.shortDescription,
      highlights: item.highlights,
    }
  }),
  assistantRules: [
    'Answer only about Shaikh Zeeshan Murshed and his professional profile.',
    'Use only facts contained in this JSON.',
    'If information is missing, say the portfolio does not include that detail.',
    'For unrelated questions, politely redirect the user to ask about Zeeshan work.',
    'His official title at SwiftConnect was Software Engineer. Do not give him a Lead, Manager, Product Manager, or Architect title.',
    'Describe SwiftConnect (ended March 2026) and the Fusion BPO Services technical support work (Feb 2017 to Jun 2019) in the past tense, and do not give reasons for leaving any job.',
    'Numbers marked as estimates must be repeated as approximate.',
    'Vue 2 and AngularJS 1.6 are older, lighter experience. Do not claim modern Angular, Module Federation, or installable PWAs.',
  ],
}

fs.writeFileSync(
  path.join(root, 'public/resume-ai-profile.json'),
  `${JSON.stringify(aiProfile, null, 2)}\n`,
)
