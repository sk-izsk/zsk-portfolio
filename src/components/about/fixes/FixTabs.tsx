import { chip, chipLabel, chips } from '@components/about/fixes/fixes.css'
import { useMarkGlide } from '@hooks/useMarkGlide'
import React, { useRef } from 'react'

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
  const tabsRef = useRef<HTMLDivElement>(null)
  useMarkGlide(tabsRef, selected)

  return (
    <div ref={tabsRef} className={chips}>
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
