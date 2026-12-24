import * as styles from '@components/about/about.css'
import { useSkills } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { block } from '@styles/layout.css'
import React from 'react'

export const SkillList: React.FC = () => {
  const { t } = useTranslation()
  const skills = useSkills()

  return (
    <div className={block}>
      <h2>{t('about.skills')}</h2>
      <dl className={styles.skills}>
        {skills?.map(({ id, title, items }) => (
          <div key={id} className={styles.skillGroup}>
            <dt className={styles.skillTitle}>{title}</dt>
            <dd className={styles.skillItems}>{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
