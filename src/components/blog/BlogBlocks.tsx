import type { BlogPost } from '@app-types/portfolio'
import { BlockFilter } from '@components/blocks/BlockFilter'
import { empty } from '@components/blocks/blocks.css'
import { InspectorDrawer } from '@components/blocks/InspectorDrawer'
import * as styles from '@components/blog/blog.css'
import { Button } from '@components/common/button/Button'
import { useBlockFilter } from '@hooks/useBlockFilter'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useBlogKinds } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { kindBadge, kindBadgeBase } from '@styles/layout.css'
import { cx } from '@utils/cn'
import { formatMonth } from '@utils/dates'
import { getKindColour } from '@utils/projects'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import React, { useState } from 'react'

interface OpenPost {
  post: BlogPost
  isOpen: boolean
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

  const countsByKind = posts.reduce<Record<string, number>>((acc, post) => {
    acc[post.kind] = (acc[post.kind] ?? 0) + 1
    return acc
  }, {})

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
        totalCount={posts.length}
        matchCount={found.length}
        countsByKind={countsByKind}
      />

      {found.length ? (
        <ul className={styles.ledger}>
          {found.map((post) => {
            const colour = getKindColour(kinds, post.kind)
            const kindName = kinds.find((item) => item.id === post.kind)?.name ?? post.kind

            return (
              <li key={post.id} className={styles.rowItem}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener"
                  className={styles.rowLink}
                  onClick={(event) => {
                    if (
                      !event.metaKey &&
                      !event.ctrlKey &&
                      !event.shiftKey &&
                      !event.altKey &&
                      event.button === 0
                    ) {
                      event.preventDefault()
                      setOpened({ post, isOpen: true })
                    }
                  }}
                >
                  <div className={styles.issueCol}>
                    <span className={styles.issueNum}>#{String(post.id).padStart(2, '0')}</span>
                    <span className={styles.issueDate}>
                      {formatMonth(post.publishDate, currentLanguage)}
                    </span>
                  </div>

                  <div className={styles.contentCol}>
                    <h2 className={styles.rowTitle}>{post.title}</h2>
                    <p className={styles.rowExcerpt}>{post.excerpt}</p>
                    <div className={styles.tagRow}>
                      {post.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className={styles.tagChip}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.metaCol}>
                    <span className={cx(kindBadgeBase, kindBadge[colour])}>{kindName}</span>
                    <span className={styles.readHint}>
                      <span>{t('blog.preview')}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className={empty}>{t('common.filters.empty')}</p>
      )}

      {opened ? (
        <InspectorDrawer
          entry={opened.post}
          eyebrow={`#${String(opened.post.id).padStart(2, '0')} · ${formatMonth(opened.post.publishDate, currentLanguage)}`}
          isOpen={opened.isOpen}
          onClose={() => setOpened({ ...opened, isOpen: false })}
          onClosed={() => setOpened(null)}
        >
          <Button as="a" href={opened.post.url} target="_blank" rel="noopener" variant="primary">
            <span>{t('blog.read')}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </Button>
        </InspectorDrawer>
      ) : null}
    </>
  )
}
