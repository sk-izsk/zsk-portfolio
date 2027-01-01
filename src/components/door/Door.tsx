import * as styles from '@components/door/door.css'
import { rooms } from '@styles/rooms.css'
import { cx } from '@utils/cn'
import React, { type MouseEventHandler, type Ref } from 'react'
import { Link } from 'react-router'

type Room = 'projects' | 'about' | 'blog' | 'contact'
type DoorState = 'closed' | 'ajar' | 'near' | 'open'

interface DoorProps {
  to: string
  room: Room
  title: string
  note?: string
  state?: DoorState
  hasReader?: boolean
  onClick?: MouseEventHandler<HTMLAnchorElement>
  ref?: Ref<HTMLAnchorElement>
}

// A room in the building: the leaf opens on its left edge into the light behind it.
export const Door: React.FC<DoorProps> = ({
  to,
  room,
  title,
  note,
  state = 'closed',
  hasReader = false,
  onClick,
  ref,
}) => {
  return (
    <Link
      ref={ref}
      to={to}
      className={cx(styles.door, rooms[room])}
      data-state={state}
      onClick={onClick}
    >
      <span className={styles.spill} aria-hidden="true" />
      <span className={styles.leaf} data-door-leaf="">
        <span className={styles.leafTitle}>{title}</span>
        {note ? <span className={styles.leafNote}>{note}</span> : null}
      </span>
      {hasReader ? <span className={styles.reader} aria-hidden="true" /> : null}
    </Link>
  )
}
