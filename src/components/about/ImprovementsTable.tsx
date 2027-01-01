import * as styles from '@components/about/about.css'
import { useImprovements } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { block, visuallyHidden } from '@styles/layout.css'
import { canAnimate } from '@utils/media'
import React, { useEffect, useRef, useState } from 'react'

interface ImprovementRowProps {
  problem: string
  before: string
  now: string
}

const ImprovementRow: React.FC<ImprovementRowProps> = ({ problem, before, now }) => {
  const { t } = useTranslation()
  const rowRef = useRef<HTMLTableRowElement>(null)
  const [isCovered, setIsCovered] = useState(false)

  useEffect(() => {
    const row = rowRef.current

    if (!row || !canAnimate()) {
      return
    }

    setIsCovered(true)

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsCovered(false)
          observer.disconnect()
        }
      },
      { threshold: 0.9 },
    )

    observer.observe(row)

    return () => observer.disconnect()
  }, [])

  return (
    <tr
      ref={rowRef}
      className={styles.tableRow}
      data-covered={isCovered ? 'true' : 'false'}
      role="row"
    >
      <th className={styles.tableProblem} scope="row" role="rowheader">
        {problem}
      </th>
      <td className={styles.tableCell} role="cell">
        <span className={styles.cellLabel}>{t('about.improvements.before')}: </span>
        {before}
      </td>
      <td className={styles.tableNow} role="cell">
        <span className={styles.cellLabel}>{t('about.improvements.now')}: </span>
        {now}
      </td>
    </tr>
  )
}

export const ImprovementsTable: React.FC = () => {
  const { t } = useTranslation()
  const improvements = useImprovements()

  return (
    <div className={block}>
      <h2>{t('about.improvements.title')}</h2>
      <table className={styles.table} role="table">
        <thead className={visuallyHidden} role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">
              {t('about.improvements.problem')}
            </th>
            <th scope="col" role="columnheader">
              {t('about.improvements.before')}
            </th>
            <th scope="col" role="columnheader">
              {t('about.improvements.now')}
            </th>
          </tr>
        </thead>
        <tbody className={styles.tableBody} role="rowgroup">
          {improvements?.map(({ id, problem, before, now }) => (
            <ImprovementRow key={id} problem={problem} before={before} now={now} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
