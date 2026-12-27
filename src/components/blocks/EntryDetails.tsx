import type { BlogPost, Project } from '@app-types/portfolio'
import * as styles from '@components/blocks/entry.css'
import { RichText } from '@components/common/richText/RichText'
import type { PropsWithChildren } from 'react'
import React from 'react'

interface EntryDetailsProps extends PropsWithChildren {
  entry: Project | BlogPost
}

// Everything about a project or a post except its title. The children are the links at the end.
export const EntryDetails: React.FC<EntryDetailsProps> = ({ entry, children }) => (
  <>
    <p className={styles.excerpt}>{entry.excerpt}</p>
    {entry.shortDescription ? (
      <RichText className={styles.description} content={entry.shortDescription} />
    ) : null}
    <ul className={styles.highlights}>
      {entry.highlights.map((highlight) => (
        <li key={highlight} className={styles.highlight}>
          <RichText content={highlight} variant="inline" />
        </li>
      ))}
    </ul>
    <p className={styles.tags}>{entry.tags.join(', ')}</p>
    <div className={styles.actions}>{children}</div>
  </>
)
