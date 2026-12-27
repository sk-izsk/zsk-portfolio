import { AboutSection } from '@components/about/AboutSection'
import * as styles from '@components/about/sheet.css'
import { useSkills } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

export const SkillList: React.FC = () => {
  const { t } = useTranslation()
  const skills = useSkills()

  return (
    <AboutSection number="03" title={t('about.skills')}>
      <dl>
        {skills?.map(({ id, title, items }) => (
          <div key={id} className={styles.row}>
            <dt className={styles.rowTitle}>{title}</dt>
            <dd className={styles.skillItems}>{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </AboutSection>
  )
}
