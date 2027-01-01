import * as styles from '@components/door/brokenDoor.css'
import { cx } from '@utils/cn'
import React from 'react'

interface BrokenDoorProps {
  className?: string
}

// A closed door whose reader refuses entry. Decoration only; the words beside it explain.
export const BrokenDoor: React.FC<BrokenDoorProps> = ({ className }) => {
  return (
    <div className={cx(styles.picture, className)} aria-hidden="true">
      <span className={styles.door} />
      <span className={styles.reader} />
    </div>
  )
}
