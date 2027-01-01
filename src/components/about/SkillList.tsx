import * as styles from '@components/about/about.css'
import { useSkills } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

export const SkillList: React.FC = () => {
  const { t } = useTranslation()
  const skills = useSkills()

  return (
    <section id="skills" className={styles.section} aria-labelledby="about-skills-heading">
      <div className={styles.sectionHeader}>
        <span className={styles.sectionEyebrow}>{t('about.sections.skills')}</span>
        <h2 id="about-skills-heading">{t('about.skills')}</h2>
      </div>
      <dl className={styles.skillsGrid}>
        {skills?.map(({ id, title, items }) => (
          <div key={id} className={styles.skillGroup}>
            <dt className={styles.skillTitle}>{title}</dt>
            <dd className={styles.skillItems}>
              {items.map((item) => (
                <span key={item} className={styles.skillTag}>
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
