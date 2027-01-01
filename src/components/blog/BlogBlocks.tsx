import type { BlogPost } from '@app-types/portfolio'
import * as styles from '@components/blog/blog.css'
import { BlockFilter } from '@components/blocks/BlockFilter'
import { EntryModal } from '@components/blocks/EntryModal'
import { Button } from '@components/common/button/Button'
import { useBlockFilter } from '@hooks/useBlockFilter'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useBlogKinds } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { formatMonth } from '@utils/dates'
import type { GeniePoint } from '@utils/genie'
import { getCenter } from '@utils/genieLayer'
import React, { useState } from 'react'
import { Link } from 'react-router'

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
      {found.length ? (
        <ol className={styles.list}>
          {found.map((post) => (
            <li key={post.id}>
              <Link
                className={styles.row}
                to={post.url}
                aria-haspopup="dialog"
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                    return
                  }
                  event.preventDefault()
                  const origin = getCenter(event.currentTarget)
                  setOpened({ post, getOrigin: () => origin, isOpen: true })
                }}
              >
                <span className={styles.date}>
                  {formatMonth(post.publishDate, currentLanguage)}
                </span>
                <h2 className={styles.title}>{post.title}</h2>
                <span className={styles.rowArrow} aria-hidden="true">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <p className={styles.empty}>{t('common.filters.empty')}</p>
      )}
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
