import type { Kind } from '@app-types/portfolio'
import * as styles from '@components/blocks/blocks.css'
import { buttonLabel } from '@components/common/button/button.css'
import { useMarkGlide } from '@hooks/useMarkGlide'
import { useTranslation } from '@localization/localize'
import { field } from '@styles/layout.css'
import { cx } from '@utils/cn'
import React, { useRef } from 'react'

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
  const kindsRef = useRef<HTMLDivElement>(null)
  useMarkGlide(kindsRef, kind)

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
      <div
        ref={kindsRef}
        className={styles.kinds}
        role="group"
        aria-label={t('common.filters.label')}
      >
        <button
          className={cx(styles.kind, styles.allKinds)}
          type="button"
          data-magnet="row"
          aria-pressed={!kind}
          onClick={() => onKind(undefined)}
        >
          <span className={buttonLabel} data-magnet-label="">
            {t('common.filters.all')}
          </span>
        </button>
        {kinds.map(({ id, name, colour }) => (
          <button
            key={id}
            className={cx(styles.kind, styles.colours[colour])}
            type="button"
            data-magnet="row"
            aria-pressed={kind === id}
            onClick={() => onKind(id)}
          >
            <span className={buttonLabel} data-magnet-label="">
              {name}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
