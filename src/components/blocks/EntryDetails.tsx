import type { BlogPost, Project } from '@app-types/portfolio'
import * as styles from '@components/blocks/entryDetails.css'
import { RichText } from '@components/common/richText/RichText'
import type { PropsWithChildren } from 'react'
import React from 'react'

interface EntryDetailsProps extends PropsWithChildren {
  entry: Project | BlogPost
  hideActions?: boolean
}

export const EntryDetails: React.FC<EntryDetailsProps> = ({
  entry,
  hideActions = false,
  children,
}) => (
  <>
    <p className={styles.excerpt}>{entry.excerpt}</p>
    {entry.shortDescription ? (
      <RichText className={styles.description} content={entry.shortDescription} />
    ) : null}
    <ul className={styles.highlights}>
      {entry.highlights.map((highlight) => (
        <li key={highlight}>
          <RichText content={highlight} variant="inline" />
        </li>
      ))}
    </ul>
    <div className={styles.tags}>
      {entry.tags.map((tag) => (
        <span key={tag} className={styles.tagItem}>
          {tag}
        </span>
      ))}
    </div>
    {!hideActions && children ? <div className={styles.actions}>{children}</div> : null}
  </>
)
