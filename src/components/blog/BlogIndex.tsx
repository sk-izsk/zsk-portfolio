import type { BlogPost } from '@app-types/portfolio'
import * as styles from '@components/blocks/entryIndex.css'
import { EntryModal } from '@components/blocks/EntryModal'
import { Button } from '@components/common/button/Button'
import { useBlockFilter } from '@hooks/useBlockFilter'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useBlogKinds } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { formatMonth } from '@utils/dates'
import React, { useState } from 'react'

interface OpenPost {
  post: BlogPost
  isOpen: boolean
}

// The posts as one numbered list; clicking a row lifts its sheet into the window.
export const BlogIndex: React.FC<{ posts: BlogPost[] }> = ({ posts }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const kinds = useBlogKinds() ?? []
  const { search, kind, found, setSearch, setKind } = useBlockFilter(posts)
  const [opened, setOpened] = useState<OpenPost | null>(null)
  // The number keeps its place in the whole list, whatever the filter shows.
  const numbers = new Map(found.map((post, index) => [post.id, index + 1]))

  const wantsNewTab = ({ metaKey, ctrlKey, shiftKey, altKey }: React.MouseEvent) =>
    metaKey || ctrlKey || shiftKey || altKey

  return (
    <div className={styles.index}>
      <div className={styles.filter}>
        <label className={styles.searchLabel}>
          {t('blog.search')}
          <input
            className={styles.searchInput}
            type="search"
            value={search}
            placeholder="TypeScript"
            autoComplete="off"
            enterKeyHint="search"
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <div className={styles.kinds} role="group" aria-label={t('common.filters.label')}>
          <button
            className={styles.kind}
            type="button"
            aria-pressed={!kind}
            onClick={() => setKind(undefined)}
          >
            {t('common.filters.all')}
          </button>
          {kinds.map(({ id, name }) => (
            <button
              key={id}
              className={styles.kind}
              type="button"
              aria-pressed={kind === id}
              onClick={() => setKind(id)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {found.length ? null : <p className={styles.empty}>{t('common.filters.empty')}</p>}

      <ul className={styles.list}>
        {found.map((post) => (
          <li key={post.id}>
            <a
              className={styles.row}
              href={post.url}
              aria-haspopup="dialog"
              onClick={(event) => {
                if (!wantsNewTab(event)) {
                  event.preventDefault()
                  setOpened({ post, isOpen: true })
                }
              }}
            >
              <span className={styles.rowNumber} aria-hidden="true">
                {String(numbers.get(post.id)).padStart(2, '0')}
              </span>
              <span className={styles.rowMain}>
                <h2 className={styles.rowTitle}>{post.title}</h2>
                {post.excerpt ? <span className={styles.rowText}>{post.excerpt}</span> : null}
              </span>
              <span className={styles.rowNote}>
                {formatMonth(post.publishDate, currentLanguage)}
              </span>
              <span className={styles.rowArrow} aria-hidden="true">
                -&gt;
              </span>
            </a>
          </li>
        ))}
      </ul>

      {opened ? (
        <EntryModal
          entry={opened.post}
          isOpen={opened.isOpen}
          onClose={() => setOpened({ ...opened, isOpen: false })}
          onClosed={() => setOpened(null)}
        >
          <Button as="a" href={opened.post.url} target="_blank" rel="noopener">
            {t('blog.read')}
          </Button>
        </EntryModal>
      ) : null}
    </div>
  )
}
