import * as styles from '@components/door/door.css'
import { useWalkTo } from '@hooks/useWalkTo'
import { useWalkStore } from '@stores/walkStore'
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
  const walkTo = useWalkTo()
  const isWalking = useWalkStore((store) => store.walk?.path === to)

  return (
    <Link
      ref={ref}
      to={to}
      className={cx(styles.door, rooms[room])}
      data-room={room}
      data-state={isWalking ? 'open' : state}
      onClick={(event) => {
        onClick?.(event)
        walkTo(event, { path: to, room, element: event.currentTarget })
      }}
    >
      <span className={styles.spill} aria-hidden="true" />
      <span className={styles.leaf} data-door-leaf="">
        <span className={styles.leafTitle}>{title}</span>
        {note ? <span className={styles.leafNote}>{note}</span> : null}
      </span>
      {hasReader ? <span className={styles.reader} data-reader="" aria-hidden="true" /> : null}
    </Link>
  )
}
