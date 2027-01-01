import { BlogBlocks } from '@components/blog/BlogBlocks'
import NotFoundScreen from '@components/notFoundScreen/NotFoundScreen'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AllProviders } from '@tests/helpers/AllProviders'
import { portfolioData } from '@tests/helpers/portfolioData'
import { afterEach, describe, expect, it } from 'vitest'

const resetChat = () =>
  useAskAiWidgetStore.setState({ isOpen: false, hasOpened: false, isButtonHidden: false })

afterEach(resetChat)

describe('communications pages', () => {
  it('renders blog posts as dated headings and opens the original article', async () => {
    render(
      <AllProviders>
        <BlogBlocks posts={portfolioData.en.blog} />
      </AllProviders>,
    )
    const post = portfolioData.en.blog[0]

    await userEvent.click(screen.getByRole('heading', { level: 2, name: post.title }))

    expect(screen.getByRole('link', { name: 'Read the post' })).toHaveAttribute('href', post.url)
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })

  it('shows a graphic not found page with a working home link', () => {
    render(
      <AllProviders path="/unknown">
        <NotFoundScreen />
      </AllProviders>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByText('404', { selector: 'span' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /go to the home page/i })).toHaveAttribute('href', '/')
  })
})
