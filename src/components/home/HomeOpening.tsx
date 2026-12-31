import * as styles from '@components/home/homeOpening.css'
import React from 'react'

interface HomeOpeningProps {
  ref?: React.Ref<HTMLDivElement>
}

export const HomeOpening: React.FC<HomeOpeningProps> = ({ ref }) => (
  <div ref={ref} className={styles.opening} aria-hidden="true">
    <canvas className={styles.canvas} />
    <span className={styles.count} />
  </div>
)
