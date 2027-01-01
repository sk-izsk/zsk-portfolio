import { portfolioData } from '@tests/helpers/portfolioData'
import { arrangeLockers, countLockerFillers, getLockerSize, splitTitle } from '@utils/projects'
import { describe, expect, it } from 'vitest'

describe('splitTitle', () => {
  it('splits English and French titles, and keeps a title without a second part', () => {
    expect(splitTitle('Tubewise: Playlists')).toEqual({ name: 'Tubewise', text: 'Playlists' })
    expect(splitTitle('Tubewise : des cours')).toEqual({ name: 'Tubewise', text: 'des cours' })
    expect(splitTitle('Portfolio Ask AI')).toEqual({ name: 'Portfolio Ask AI', text: '' })
  })
})

describe('locker sizes', () => {
  const project = (title: string, kind = 'app') => ({ title, kind })

  it('gives the first two work projects big lockers and the rest wide ones', () => {
    expect(getLockerSize(project('Access management: doors', 'work'), 0)).toBe('big')
    expect(getLockerSize(project('Online leases: signed', 'work'), 1)).toBe('big')
    expect(getLockerSize(project('Shared SDKs: once', 'work'), 2)).toBe('wide')
    expect(getLockerSize(project('Support: pocket', 'work'), 5)).toBe('wide')
  })

  it('makes a personal project wide only when its name is longer than 14 characters', () => {
    expect(getLockerSize(project('Whisper Chat: messaging'), 0)).toBe('single')
    expect(getLockerSize(project('zsk-use-sound: hook'), 0)).toBe('single')
    expect(getLockerSize(project('Portfolio Ask AI'), 0)).toBe('wide')
    expect(getLockerSize(project('zsk-react-error: reporter'), 0)).toBe('wide')
  })

  it('puts professional work first and keeps the data order inside each group', () => {
    const arranged = arrangeLockers(portfolioData.en.projects)
    const workCount = portfolioData.en.projects.filter(({ kind }) => kind === 'work').length

    expect(arranged).toHaveLength(portfolioData.en.projects.length)
    expect(arranged.slice(0, workCount).map(({ project }) => project.kind)).toEqual(
      Array.from({ length: workCount }, () => 'work'),
    )
    expect(arranged.slice(workCount).every(({ project }) => project.kind !== 'work')).toBe(true)
  })
})

describe('countLockerFillers', () => {
  it('counts the cells needed to complete the wall without holes', () => {
    expect(countLockerFillers([], 6)).toBe(0)
    expect(countLockerFillers(['big', 'big', 'wide', 'wide', 'wide', 'wide'], 6)).toBe(2)
    expect(countLockerFillers(['big', 'wide', 'single'], 2)).toBe(1)
    expect(countLockerFillers(['single'], 6)).toBe(5)
  })

  it('needs none when the last row is already full', () => {
    expect(
      countLockerFillers(['big', 'big', 'wide', 'wide', 'wide', 'wide', 'single', 'single'], 6),
    ).toBe(0)
  })
})

const files = import.meta.glob<string>('/public/images/prints/*.svg', {
  eager: true,
  import: 'default',
  query: '?raw',
})

describe('project drawings', () => {
  it('has every drawing the data asks for', () => {
    portfolioData.en.projects
      .filter(({ print }) => print && print !== 'letters')
      .forEach(({ print }) => {
        const svg = files[`/public/images/prints/${print}.svg`]

        // Firefox can't print a drawing that doesn't say how large it is.
        expect(svg).toMatch(/^<svg [^>]*width="\d+" height="\d+"/)
      })
  })
})
