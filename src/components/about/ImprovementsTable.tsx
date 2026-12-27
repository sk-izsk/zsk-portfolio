import { AboutSection } from '@components/about/AboutSection'
import * as styles from '@components/about/sheet.css'
import { useImprovements } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

export const ImprovementsTable: React.FC = () => {
  const { t } = useTranslation()
  const improvements = useImprovements()

  return (
    <AboutSection number="06" title={t('about.improvements.title')}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.tableHeadCell}>{t('about.improvements.problem')}</th>
            <th className={styles.tableHeadCell}>{t('about.improvements.before')}</th>
            <th className={styles.tableHeadCell}>{t('about.improvements.now')}</th>
          </tr>
        </thead>
        <tbody>
          {improvements?.map(({ id, problem, before, now }) => (
            <tr key={id} className={styles.tableRow}>
              <th className={styles.tableProblem} scope="row">
                {problem}
              </th>
              <td className={styles.tableCell}>
                <span className={styles.cellLabel}>{t('about.improvements.before')}: </span>
                {before}
              </td>
              <td className={styles.tableResult}>
                <span className={styles.cellLabel}>{t('about.improvements.now')}: </span>
                {now}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AboutSection>
  )
}
