import type { BlogPost } from '@app-types/portfolio'
import { BlockFilter } from '@components/blocks/BlockFilter'
import { BlockGrid } from '@components/blocks/BlockGrid'
import { empty } from '@components/blocks/blocks.css'
import { EntryModal } from '@components/blocks/EntryModal'
import { Button } from '@components/common/button/Button'
import { useBlockFilter } from '@hooks/useBlockFilter'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useBlogKinds } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { formatMonth } from '@utils/dates'
import type { GeniePoint } from '@utils/genie'
import { getKindColour } from '@utils/projects'
import React, { useState } from 'react'

interface OpenPost {
  post: BlogPost
  isOpen: boolean
  getOrigin: () => GeniePoint
}

interface BlogBlocksProps {
  posts: BlogPost[]
}

export const BlogBlocks: React.FC<BlogBlocksProps> = ({ posts }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const kinds = useBlogKinds() ?? []
  const { search, kind, found, setSearch, setKind } = useBlockFilter(posts)
  const [opened, setOpened] = useState<OpenPost | null>(null)

  return (
    <>
      <BlockFilter
        label={t('blog.search')}
        placeholder="TypeScript"
        search={search}
        onSearch={setSearch}
        kinds={kinds}
        kind={kind}
        onKind={setKind}
      />
      {found.length ? null : <p className={empty}>{t('common.filters.empty')}</p>}
      <BlockGrid
        heading="h2"
        hasLongTitles
        blocks={found.map((post) => ({
          id: post.id,
          href: post.url,
          title: post.title,
          note: formatMonth(post.publishDate, currentLanguage),
          colour: getKindColour(kinds, post.kind),
        }))}
        onOpen={(id, getOrigin) => {
          const post = posts.find((item) => item.id === id)
          setOpened(post ? { post, getOrigin, isOpen: true } : null)
        }}
      />
      {opened ? (
        <EntryModal
          entry={opened.post}
          isOpen={opened.isOpen}
          getOrigin={opened.getOrigin}
          onClose={() => setOpened({ ...opened, isOpen: false })}
          onClosed={() => setOpened(null)}
        >
          <Button as="a" href={opened.post.url} target="_blank" rel="noopener">
            {t('blog.read')}
          </Button>
        </EntryModal>
      ) : null}
    </>
  )
}
