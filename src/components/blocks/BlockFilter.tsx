import type { Kind } from '@app-types/portfolio'
import * as styles from '@components/blocks/blocks.css'
import { useTranslation } from '@localization/localize'
import { field } from '@styles/layout.css'
import { cx } from '@utils/cn'
import React from 'react'

interface BlockFilterProps {
  label: string
  placeholder: string
  search: string
  onSearch: (value: string) => void
  kinds: Kind[]
  kind: string | undefined
  onKind: (kind: string | undefined) => void
}

export const BlockFilter: React.FC<BlockFilterProps> = ({
  label,
  placeholder,
  search,
  onSearch,
  kinds,
  kind,
  onKind,
}) => {
  const { t } = useTranslation()

  return (
    <div className={styles.filter}>
      <label className={styles.search}>
        {label}
        <input
          className={field}
          type="search"
          value={search}
          placeholder={placeholder}
          autoComplete="off"
          enterKeyHint="search"
          onChange={(event) => onSearch(event.target.value)}
        />
      </label>
      <div className={styles.kinds} role="group" aria-label={t('common.filters.label')}>
        <button
          className={cx(styles.kind, styles.allKinds)}
          type="button"
          aria-pressed={!kind}
          onClick={() => onKind(undefined)}
        >
          {t('common.filters.all')}
        </button>
        {kinds.map(({ id, name, colour }) => (
          <button
            key={id}
            className={cx(styles.kind, styles.colours[colour])}
            type="button"
            aria-pressed={kind === id}
            onClick={() => onKind(id)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
