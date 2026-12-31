import * as styles from '@components/home/homeOpening.css'
import React from 'react'

export const HomeOpening: React.FC<{ ref?: React.Ref<HTMLDivElement> }> = ({ ref }) => (
  <div ref={ref} className={styles.opening} aria-hidden="true">
    <canvas className={styles.canvas} />
    <span className={styles.count} />
  </div>
)
