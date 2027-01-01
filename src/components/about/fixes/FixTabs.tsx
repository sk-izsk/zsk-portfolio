import { chip, chipLabel, chips } from '@components/about/fixes/fixes.css'
import React from 'react'

interface FixTabsProps<Id extends string> {
  options: Array<{ id: Id; label: string }>
  selected: Id
  onSelect: (id: Id) => void
}

export const FixTabs = <Id extends string>({
  options,
  selected,
  onSelect,
}: FixTabsProps<Id>): React.ReactNode => {
  return (
    <div className={chips} role="group">
      {options.map(({ id, label }) => (
        <button
          key={id}
          className={chip}
          type="button"
          aria-pressed={id === selected}
          onClick={() => onSelect(id)}
        >
          <span className={chipLabel}>{label}</span>
        </button>
      ))}
    </div>
  )
}
