import { swatch } from '@components/topBar/themePicker.css'
import { type ColourName, themes } from '@utils/theme'
import React from 'react'

interface ColourSwatchProps {
  name: ColourName
}

const BUTTON_HOLES = [
  [15.5, 15.5],
  [24.5, 15.5],
  [15.5, 24.5],
  [24.5, 24.5],
]

// A colour set in one circle: a printed dot on Paper, a sewing button on Fabric.
export const ColourSwatch: React.FC<ColourSwatchProps> = ({ name }) => {
  const { look, color } = themes[name]

  return (
    <svg className={swatch} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill={color.ink} />
      {look === 'paper' ? (
        <path d="M34.14 5.86A20 20 0 0 0 5.86 34.14Z" fill={color.ground} />
      ) : (
        <>
          <circle cx="20" cy="20" r="17" fill={color.ground} />
          {BUTTON_HOLES.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" fill={color.ink} />
          ))}
        </>
      )}
    </svg>
  )
}
