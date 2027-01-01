import type { Kind } from '@app-types/portfolio'
import * as styles from '@components/blocks/blocks.css'
import { useTranslation } from '@localization/localize'
import { vars } from '@styles/theme.css'
import { Search, X } from 'lucide-react'
import React from 'react'

interface BlockFilterProps {
  label: string
  placeholder: string
  search: string
  onSearch: (value: string) => void
  kinds: Kind[]
  kind: string | undefined
  onKind: (id: string | undefined) => void
  totalCount: number
  matchCount: number
  countsByKind?: Record<string, number>
}

export const BlockFilter: React.FC<BlockFilterProps> = ({
  label,
  placeholder,
  search,
  onSearch,
  kinds,
  kind,
  onKind,
  totalCount,
  matchCount,
  countsByKind,
}) => {
  const { t } = useTranslation()

  return (
    <div className={styles.filterBar}>
      <div className={styles.filterTopRow}>
        <label className={styles.searchLabel}>
          <span>{label}</span>
          <span className={styles.searchWrap}>
            <Search size={16} className={styles.searchIcon} aria-hidden="true" />
            <input
              className={styles.searchInput}
              type="search"
              placeholder={placeholder}
              value={search}
              onChange={(event) => onSearch(event.target.value)}
            />
            {search ? (
              <button
                type="button"
                className={styles.clearButton}
                aria-label={t('common.filters.clear')}
                onClick={() => onSearch('')}
              >
                <X size={15} aria-hidden="true" />
              </button>
            ) : null}
          </span>
        </label>

        <span className={styles.matchCount} role="status" aria-live="polite">
          {t('common.filters.results', { count: matchCount })}
        </span>
      </div>

      <div className={styles.kindRow} role="group" aria-label={t('common.filters.label')}>
        <button
          type="button"
          className={styles.kindPill}
          aria-pressed={!kind}
          onClick={() => onKind(undefined)}
        >
          <span>{t('common.filters.all')}</span>
          <span className={styles.kindCount} aria-hidden="true">
            {totalCount}
          </span>
        </button>

        {kinds.map((item) => {
          const dotColor =
            vars.kind[item.colour as keyof typeof vars.kind]?.text ?? vars.color.accent
          const count = countsByKind?.[item.id]

          return (
            <button
              key={item.id}
              type="button"
              className={styles.kindPill}
              aria-pressed={kind === item.id}
              onClick={() => onKind(kind === item.id ? undefined : item.id)}
            >
              <span
                className={styles.kindDot}
                style={{ backgroundColor: dotColor }}
                aria-hidden="true"
              />
              <span>{item.name}</span>
              {count !== undefined ? (
                <span className={styles.kindCount} aria-hidden="true">
                  {count}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}
