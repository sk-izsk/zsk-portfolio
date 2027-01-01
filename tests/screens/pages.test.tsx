import AboutScreen from '@screens/AboutScreen'
import BlogScreen from '@screens/BlogScreen'
import ContactScreen from '@screens/ContactScreen'
import HomeScreen from '@screens/HomeScreen'
import ProjectScreen from '@screens/ProjectScreen'
import { sendContactMessage } from '@services/contactForm'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AllProviders } from '@tests/helpers/AllProviders'
import { portfolioData } from '@tests/helpers/portfolioData'
import { splitTitle } from '@utils/projects'
import type { ReactNode } from 'react'
import { Route, Routes } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { changeLanguage } from 'zsk-react-i18n'

vi.mock('@services/contactForm', () => ({ sendContactMessage: vi.fn() }))

const open = (page: ReactNode, path?: string) =>
  render(<AllProviders path={path}>{page}</AllProviders>)

const openProjects = (path = '/projects') =>
  open(
    <Routes>
      <Route path="/projects/:slug?" element={<ProjectScreen />} />
    </Routes>,
    path,
  )

const getBlock = (title: string) =>
  screen.getByRole('heading', { name: splitTitle(title).name }).closest('a')!

// These look projects up by what they have, so editing the data doesn't break the tests.
const { projects } = portfolioData.en
const withDemoOnAbout = projects.find(({ company, about_demo }) => company && about_demo)!
const withLinks = projects.find(({ demo_link, url }) => demo_link && url)!

afterEach(() => changeLanguage('en'))

describe('Home', () => {
  const checkDoors = (doors: readonly (readonly [string, string])[]) => {
    for (const [name, path] of doors) {
      expect(screen.getByRole('link', { name: new RegExp(name) })).toHaveAttribute('href', path)
    }
  }

  it('states the headline and the paragraph', () => {
    open(<HomeScreen />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Zeeshan builds the software that opens doors',
    )
    const paragraph = screen.getByText(/Senior frontend engineer in Montréal/)

    expect(paragraph).toHaveTextContent(
      'At SwiftConnect I built the web app where companies decide who can open which doors.',
    )
    expect(paragraph).toHaveTextContent('Yours could be next.')
  })

  it('opens the four rooms with the right addresses', () => {
    open(<HomeScreen />)

    checkDoors([
      ['Projects', '/projects'],
      ['About', '/about'],
      ['Blog', '/blog'],
      ['Contact', '/contact'],
    ])
    expect(
      screen.getByText(`${portfolioData.en.projects.length} things I built`),
    ).toBeInTheDocument()
  })

  it('shows French words and doors on the French home page', async () => {
    await changeLanguage('fr')
    open(<HomeScreen />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Zeeshan crée les logiciels qui ouvrent les portes',
    )
    expect(screen.getByText(/Ingénieur frontend senior à Montréal/)).toHaveTextContent(
      'La vôtre pourrait être la prochaine.',
    )
    checkDoors([
      ['Projets', '/projects'],
      ['À propos', '/about'],
      ['Blogue', '/blog'],
      ['Contact', '/contact'],
    ])
    expect(
      screen.getByText(`${portfolioData.fr.projects.length} choses que j’ai créées`),
    ).toBeInTheDocument()
  })

  it('hides the decorative badge from screen readers', () => {
    open(<HomeScreen />)

    const name = screen.getByText(portfolioData.en.personalInfo.name)
    const job = screen.getByText(portfolioData.en.personalInfo.title)

    expect(name.closest('[aria-hidden="true"]')).toBeInTheDocument()
    expect(job.closest('[aria-hidden="true"]')).toBeInTheDocument()
  })
})

describe('About', () => {
  it('shows every job, skill group and problem', () => {
    open(<AboutScreen />)

    portfolioData.en.experience.forEach(({ company }) =>
      expect(screen.getByRole('heading', { name: company })).toBeInTheDocument(),
    )
    portfolioData.en.skills.forEach(({ title }) =>
      expect(screen.getAllByText(title).length).toBeGreaterThan(0),
    )
    portfolioData.en.improvements.forEach(({ problem }) =>
      expect(screen.getByText(problem)).toBeInTheDocument(),
    )
    portfolioData.en.education.forEach(({ degree }) =>
      expect(screen.getByRole('heading', { name: degree })).toBeInTheDocument(),
    )
    expect(document.querySelectorAll('details')).toHaveLength(7)
  })

  it('shows the length of each job in its period line', () => {
    open(<AboutScreen />)

    const firstJob = portfolioData.en.experience[0]
    const floor = document.querySelector(`[data-floor-id="${firstJob.id}"]`)!

    expect(floor).toHaveTextContent(firstJob.company)
    expect(floor).toHaveTextContent(/years|year|months|month/)
  })

  it('keeps the improvements as a table for screen readers', () => {
    open(<AboutScreen />)

    const table = screen.getByRole('table')
    const problems = portfolioData.en.improvements.map(({ problem }) => problem)

    expect(
      within(table)
        .getAllByRole('rowheader')
        .map((cell) => cell.textContent),
    ).toEqual(problems)
  })

  it('opens the demo a project links to', () => {
    open(<AboutScreen />, '/about#library')

    expect(document.getElementById('library')).toHaveAttribute('open')
  })

  it('redraws one field per keystroke after the fix, and all of them before', async () => {
    open(<AboutScreen />)
    const forms = document.getElementById('forms')!

    await userEvent.type(within(forms).getAllByLabelText('Role')[0], 'ab')

    expect(forms).toHaveTextContent(/before16.*after2/)
  })

  it('updates one app with copies and all three with the library', async () => {
    open(<AboutScreen />, '/about#library')

    await userEvent.click(screen.getByRole('button', { name: 'Purple' }))
    expect(screen.getByText(/1 of 3 apps updated/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'One library' }))
    await userEvent.click(screen.getByRole('button', { name: 'Purple' }))
    expect(screen.getByText(/All 3 apps updated/)).toBeInTheDocument()
  })

  it('keeps only a few of the 10,000 rows on the page', () => {
    open(<AboutScreen />, '/about#tables')

    expect(screen.getAllByText(/^Visit /).length).toBeLessThan(15)
  })
})

describe('Projects', () => {
  it('names the company of professional work and links to its demo', async () => {
    openProjects()

    await userEvent.click(getBlock(withDemoOnAbout.title))
    const dialog = screen.getByRole('dialog')

    expect(dialog).toHaveTextContent(`private work at ${withDemoOnAbout.company}`)
    expect(within(dialog).getByRole('link')).toHaveAttribute(
      'href',
      `/about#${withDemoOnAbout.about_demo}`,
    )

    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('links every personal project to its code', async () => {
    openProjects()

    await userEvent.click(getBlock(withLinks.title))

    expect(screen.getByRole('link', { name: 'See it live' })).toHaveAttribute(
      'href',
      withLinks.demo_link,
    )
    expect(screen.getByRole('link', { name: 'See the code' })).toBeInTheDocument()
  })

  it('shows a shared link as a page of its own, with everything the window has', () => {
    const project = withLinks
    openProjects(`/projects/${project.slug}`)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(project.title)
    expect(screen.getByText(project.excerpt)).toBeInTheDocument()
    expect(document.title).toContain(project.title)
    expect(screen.getByRole('link', { name: 'See all projects' })).toHaveAttribute(
      'href',
      '/projects',
    )
  })

  it('says so when there is no project at an address', () => {
    openProjects('/projects/nothing-here')

    expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument()
  })

  it('has a heading and a real address on every block', () => {
    openProjects()

    portfolioData.en.projects.forEach(({ title, slug }) => {
      const heading = screen.getByRole('heading', { level: 3, name: splitTitle(title).name })

      expect(heading.closest('a')).toHaveAttribute('href', `/projects/${slug}`)
    })
  })

  it('filters by kind and by search, and says when nothing matches', async () => {
    openProjects()
    const countBlocks = () => document.querySelectorAll('li > a').length

    await userEvent.click(screen.getByRole('button', { name: 'At work' }))
    expect(countBlocks()).toBe(
      portfolioData.en.projects.filter(({ kind }) => kind === 'work').length,
    )
    await userEvent.type(screen.getByRole('searchbox'), 'guiker')
    expect(countBlocks()).toBe(projects.filter(({ company }) => company === 'Guiker').length)
    await userEvent.type(screen.getByRole('searchbox'), ' nothing')
    expect(countBlocks()).toBe(0)
    expect(screen.getByText(/nothing matches|no .*match/i)).toBeInTheDocument()
  })
})

describe('Blog', () => {
  it('opens a post in a window that links to the article', async () => {
    open(<BlogScreen />)
    const [post] = portfolioData.en.blog

    await userEvent.click(screen.getByRole('heading', { name: post.title }).closest('a')!)

    expect(screen.getByRole('link', { name: 'Read the post' })).toHaveAttribute('href', post.url)

    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('puts the excerpt in the link that opens its slot', () => {
    open(<BlogScreen />)
    const post = portfolioData.en.blog[0]
    const link = screen.getByRole('heading', { name: post.title }).closest('a')!

    expect(within(link).getByText(post.excerpt)).toBeInTheDocument()
  })

  it('groups the posts under their year when there are more than twelve', () => {
    open(<BlogScreen />)
    const years = new Set(portfolioData.en.blog.map(({ publishDate }) => publishDate.slice(0, 4)))

    years.forEach((year) => {
      expect(screen.getByText(year)).toBeInTheDocument()
    })
  })
})

describe('Contact', () => {
  it('says in both languages when they are available', async () => {
    const { unmount } = open(<ContactScreen />)
    expect(screen.getByText(/Availability: Full time, Remote/)).toBeInTheDocument()
    unmount()

    await changeLanguage('fr')
    open(<ContactScreen />)
    expect(screen.getByText(/Disponibilité: Temps plein, À distance/)).toBeInTheDocument()
  })

  const fillIn = async () => {
    await userEvent.type(screen.getByLabelText('Your name'), 'Ada')
    await userEvent.type(screen.getByLabelText('Your email'), 'ada@example.com')
    await userEvent.type(screen.getByLabelText('Message'), 'Hello')
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }))
  }

  it('sends the message and empties the form', async () => {
    vi.mocked(sendContactMessage).mockResolvedValue()
    open(<ContactScreen />)
    await fillIn()

    expect(await screen.findByText(/on its way/)).toBeInTheDocument()
    expect(vi.mocked(sendContactMessage).mock.calls[0][0]).toEqual({
      name: 'Ada',
      email: 'ada@example.com',
      message: 'Hello',
      website: '',
    })
    expect(screen.getByLabelText('Message')).toHaveValue('')
  })

  it('sends nothing while a field is empty, and says which one', async () => {
    vi.mocked(sendContactMessage).mockClear()
    open(<ContactScreen />)
    await userEvent.type(screen.getByLabelText('Your name'), 'Ada')
    await userEvent.type(screen.getByLabelText('Message'), '   ')
    await userEvent.click(screen.getByRole('button', { name: 'Send message' }))

    expect(sendContactMessage).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Your name')).toBeValid()
    expect(screen.getByLabelText('Your email')).toHaveAccessibleDescription(/full email address/)
    expect(screen.getByLabelText('Your email')).toHaveFocus()
    expect(screen.getByLabelText('Message')).toHaveAccessibleDescription('Please write a message.')

    await userEvent.type(screen.getByLabelText('Your email'), 'a')
    expect(screen.queryByText(/full email address/)).not.toBeInTheDocument()
  })

  it('keeps the text and offers the email address when sending fails', async () => {
    vi.mocked(sendContactMessage).mockRejectedValue(new Error('offline'))
    open(<ContactScreen />)
    await fillIn()

    expect(await screen.findByText(/didn’t go through/)).toHaveTextContent(
      portfolioData.en.contact.email,
    )
    expect(screen.getByLabelText('Message')).toHaveValue('Hello')
  })
})

describe('French', () => {
  it.each([
    ['À propos', AboutScreen],
    ['Projets', ProjectScreen],
    ['Blogue', BlogScreen],
    ['Sonnez à la porte', ContactScreen],
  ])('shows %s without a missing text', async (title, Page) => {
    await changeLanguage('fr')
    open(<Page />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title)
    expect(document.body.textContent).not.toMatch(
      /\b(about|projects|blog|contact|common)\.[a-zA-Z]+/,
    )
  })
})
