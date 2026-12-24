import * as styles from '@components/about/about.css'
import { useImprovements } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { block } from '@styles/layout.css'
import React from 'react'

export const ImprovementsTable: React.FC = () => {
  const { t } = useTranslation()
  const improvements = useImprovements()

  return (
    <div className={block}>
      <h2>{t('about.improvements.title')}</h2>
      <table className={styles.table}>
        <thead className={styles.tableHead}>
          <tr>
            <th>{t('about.improvements.problem')}</th>
            <th>{t('about.improvements.before')}</th>
            <th>{t('about.improvements.now')}</th>
          </tr>
        </thead>
        <tbody>
          {improvements?.map(({ id, problem, before, now }) => (
            <tr key={id} className={styles.tableRow}>
              <th className={styles.tableCell} scope="row">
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
    </div>
  )
}
