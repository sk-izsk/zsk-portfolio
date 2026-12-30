import * as styles from '@components/blocks/blocks.css'
import { useBlockGlide } from '@hooks/useBlockGlide'
import { cx } from '@utils/cn'
import type { GeniePoint } from '@utils/genie'
import { getCenter } from '@utils/genieLayer'
import React, { type MouseEvent, useRef } from 'react'
import { Link } from 'react-router'

interface Block {
  id: number
  // The page behind the block, for search engines and for opening it in a new tab.
  href: string
  title: string
  text?: string
  note: string
  // The place of its kind in the filter, which decides the colour.
  colour: number
}

interface BlockGridProps {
  blocks: Block[]
  // One level below the heading above the blocks.
  heading: 'h2' | 'h4'
  hasLongTitles?: boolean
  // The window opens out of the block that was clicked.
  onOpen: (id: number, getOrigin: () => GeniePoint) => void
}

const wantsNewTab = ({ metaKey, ctrlKey, shiftKey, altKey }: MouseEvent) =>
  metaKey || ctrlKey || shiftKey || altKey

export const BlockGrid: React.FC<BlockGridProps> = ({
  blocks,
  heading: Heading,
  hasLongTitles,
  onOpen,
}) => {
  const gridRef = useRef<HTMLUListElement>(null)
  useBlockGlide(gridRef, blocks.map(({ id }) => id).join())

  return (
    <ul ref={gridRef} className={styles.grid}>
      {blocks.map(({ id, href, title, text, note, colour }) => (
        <li key={id} className={styles.cell}>
          <Link
            className={cx(styles.block, styles.colours[colour])}
            to={href}
            aria-haspopup="dialog"
            onClick={(event) => {
              const { currentTarget } = event

              if (!wantsNewTab(event)) {
                event.preventDefault()
                onOpen(id, () => getCenter(currentTarget))
              }
            }}
          >
            <Heading className={cx(styles.blockTitle, hasLongTitles && styles.longTitle)}>
              {title}
            </Heading>
            {text ? <span>{text}</span> : null}
            <small className={styles.blockNote}>{note}</small>
          </Link>
        </li>
      ))}
    </ul>
  )
}
