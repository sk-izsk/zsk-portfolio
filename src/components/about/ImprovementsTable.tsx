import * as styles from '@components/about/about.css'
import { useImprovements } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

export const ImprovementsTable: React.FC = () => {
  const { t } = useTranslation()
  const improvements = useImprovements()

  return (
    <section id="impact" className={styles.section} aria-labelledby="about-impact-heading">
      <div className={styles.sectionHeader}>
        <span className={styles.sectionEyebrow}>{t('about.sections.impact')}</span>
        <h2 id="about-impact-heading">{t('about.improvements.title')}</h2>
      </div>
      <div className={styles.tableFrame}>
        <table className={styles.table}>
          <thead className={styles.tableHead}>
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
                  <span className={styles.cellLabel}>{t('about.improvements.before')}</span>
                  {before}
                </td>
                <td className={styles.tableResult}>
                  <span className={styles.cellLabel}>{t('about.improvements.now')}</span>
                  {now}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
