import * as styles from '@components/home/hallway.css'
import React, { type Ref } from 'react'

interface BadgeProps {
  ref?: Ref<HTMLDivElement>
  name: string
  job: string
}

export const Badge: React.FC<BadgeProps> = ({ ref, name, job }) => (
  <div ref={ref} className={styles.badge} aria-hidden="true">
    <img className={styles.badgeImage} src="/images/zee-memoji.png" alt="" draggable={false} />
    <b className={styles.badgeName}>{name}</b>
    <small className={styles.badgeJob}>{job}</small>
  </div>
)
