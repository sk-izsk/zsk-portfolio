import { homeEn } from '@components/home/localization/en'
import { homeFr } from '@components/home/localization/fr'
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
// There is no WebGL here, so the line falls back to its buttons.
vi.mock('@utils/clothesline', () => ({
  createClothesline: () => {
    throw new Error('No WebGL')
  },
}))

const open = (page: ReactNode, path?: string) =>
  render(<AllProviders path={path}>{page}</AllProviders>)

const openProjects = (path = '/projects') =>
  open(
    <Routes>
      <Route path="/projects/:slug?" element={<ProjectScreen />} />
    </Routes>,
    path,
  )

// These look projects up by what they have, so editing the data doesn't break the tests.
const { projects } = portfolioData.en
const withDemoOnAbout = projects.find(({ company, about_demo }) => company && about_demo)!
const withLinks = projects.find(({ demo_link, url }) => demo_link && url)!

afterEach(() => changeLanguage('en'))

describe('Home', () => {
  it('shows the name as a visible h1 and gives a direct contact link', () => {
    open(<HomeScreen />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Shaikh Zeeshan Murshed')
    expect(screen.getByRole('link', { name: /get in touch/i })).toHaveAttribute(
      'href',
      `mailto:${portfolioData.en.contact.email}`,
    )
  })

  it('shows the localized introduction, selected work, career and accessible door print', () => {
    open(<HomeScreen />)

    expect(screen.getByText(homeEn.intro)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Selected work' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Career' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Access Studies, print 01/ })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /one dot per day/i })).not.toBeInTheDocument()
  })

  it('keeps the full name in both home language bundles', () => {
    for (const home of [homeEn, homeFr]) {
      expect(home.name).toBe('Shaikh Zeeshan Murshed')
      expect(home.intro).toMatch(/React/)
    }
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
    expect(document.querySelectorAll('details[id]')).toHaveLength(7)
    expect(screen.getByText('More about me')).toBeInTheDocument()
  })

  it('lists seven keyboard-accessible exhibits and opens them from the contents', async () => {
    open(<AboutScreen />)
    const nav = screen.getByRole('navigation', { name: 'Open an exhibit' })
    const links = within(nav).getAllByRole('link')

    expect(links).toHaveLength(7)
    links.forEach((link, index) => {
      expect(link).toHaveAttribute(
        'href',
        `#${['forms', 'library', 'uploads', 'tables', 'sessions', 'emails', 'errors'][index]}`,
      )
    })
    links[1].focus()
    await userEvent.keyboard('{Enter}')
    expect(document.getElementById('library')).toHaveAttribute('open')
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
  it('shows professional work details and links to its demo', () => {
    openProjects(`/projects/${withDemoOnAbout.slug}`)

    expect(
      screen.getByText(`This is private work at ${withDemoOnAbout.company}, so there’s no link.`),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /small copy on my About page/i })).toHaveAttribute(
      'href',
      `/about#${withDemoOnAbout.about_demo}`,
    )
  })

  it('links personal project pages to their live site and code', () => {
    openProjects(`/projects/${withLinks.slug}`)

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

  it('has a heading and a real address on every project row', () => {
    openProjects()

    portfolioData.en.projects.forEach(({ title, slug }) => {
      const heading = screen.getByRole('heading', { level: 2, name: splitTitle(title).name })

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

  it('shows the index as readable linked rows without a canvas', () => {
    openProjects()

    expect(screen.getByRole('heading', { level: 1, name: 'Projects' })).toBeInTheDocument()
    expect(screen.getByText(`${projects.length} projects`)).toBeInTheDocument()
    expect(document.querySelector('canvas')).not.toBeInTheDocument()
    expect(document.querySelectorAll('li > a')).toHaveLength(projects.length)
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
})

describe('Contact', () => {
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
    ['Écrivez-moi', ContactScreen],
  ])('shows %s without a missing text', async (title, Page) => {
    await changeLanguage('fr')
    open(<Page />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title)
    expect(document.body.textContent).not.toMatch(
      /\b(about|projects|blog|contact|common)\.[a-zA-Z]+/,
    )
  })
})
