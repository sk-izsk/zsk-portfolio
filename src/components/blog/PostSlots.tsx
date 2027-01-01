import type { BlogPost } from '@app-types/portfolio'
import * as styles from '@components/blog/postSlots.css'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { cx } from '@utils/cn'
import { formatMonth } from '@utils/dates'
import React, { type MouseEvent } from 'react'
import { Link } from 'react-router'

const YEAR_GROUP_THRESHOLD = 12

interface PostSlotsProps {
  posts: BlogPost[]
  onOpen: (id: number) => void
}

const wantsNewTab = ({ metaKey, ctrlKey, shiftKey, altKey }: MouseEvent) =>
  metaKey || ctrlKey || shiftKey || altKey

const groupByYear = (posts: BlogPost[]) => {
  const groups = new Map<string, BlogPost[]>()

  for (const post of posts) {
    const year = post.publishDate.slice(0, 4)
    const yearPosts = groups.get(year)

    if (yearPosts) {
      yearPosts.push(post)
    } else {
      groups.set(year, [post])
    }
  }

  return [...groups].map(([year, yearPosts]) => ({ year, posts: yearPosts }))
}

export const PostSlots: React.FC<PostSlotsProps> = ({ posts, onOpen }) => {
  const { currentLanguage } = useLanguageSwitch()
  const newestId = posts[0]?.id
  const groups = posts.length > YEAR_GROUP_THRESHOLD ? groupByYear(posts) : [{ year: null, posts }]

  const renderPost = (post: BlogPost) => (
    <li key={post.id}>
      <Link
        className={cx(styles.slot, post.id === newestId && styles.newest)}
        to={post.url}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (!wantsNewTab(event)) {
            event.preventDefault()
            // Safari does not focus a clicked link, and the window grows out of the focused one.
            event.currentTarget.focus()
            onOpen(post.id)
          }
        }}
      >
        <div className={styles.face}>
          <h2 className={styles.title}>{post.title}</h2>
          <time className={styles.date} dateTime={post.publishDate}>
            {formatMonth(post.publishDate, currentLanguage)}
          </time>
        </div>
        <div className={styles.gap}>
          <p className={styles.excerpt}>
            <span className={styles.excerptText}>{post.excerpt}</span>
          </p>
        </div>
      </Link>
    </li>
  )

  return (
    <div className={styles.slots}>
      {groups.map(({ year, posts: groupPosts }) =>
        year === null ? (
          <ul key="all">{groupPosts.map(renderPost)}</ul>
        ) : (
          <section key={year} className={styles.group}>
            <p className={styles.year}>{year}</p>
            <ul>{groupPosts.map(renderPost)}</ul>
          </section>
        ),
      )}
    </div>
  )
}
