import * as styles from '@components/about/sheet.css'
import type { PropsWithChildren } from 'react'
import React from 'react'

interface AboutSectionProps extends PropsWithChildren {
  // The clause number on the sheet, drawn in mono.
  number: string
  title: string
  intro?: string
}

// One clause of the About sheet: a numbered rule, a title, and the clause itself.
export const AboutSection: React.FC<AboutSectionProps> = ({ number, title, intro, children }) => (
  <section className={styles.section}>
    <h2 className={styles.heading}>
      <span className={styles.headingNumber} aria-hidden="true">
        {number}
      </span>
      {title}
    </h2>
    {intro ? <p className={styles.intro}>{intro}</p> : null}
    {children}
  </section>
)
