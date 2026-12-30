import { button, buttonLabel } from '@components/common/button/button.css'
import { cx } from '@utils/cn'
import React from 'react'

type ButtonProps =
  | (React.ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' })
  | (React.AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a'; href: string })

// The label moves on its own, so it can lean further than the button. See useMagneticButtons.ts.
const label = (children: React.ReactNode) => (
  <span className={buttonLabel} data-magnet-label="">
    {children}
  </span>
)

export const Button: React.FC<ButtonProps> = (props) => {
  if (props.as === 'a') {
    const { as: _as, className, children, ...rest } = props

    return (
      <a {...rest} className={cx(button, className)} data-magnet="">
        {label(children)}
      </a>
    )
  }

  const { as: _as, className, children, ...rest } = props

  return (
    <button {...rest} className={cx(button, className)} data-magnet="">
      {label(children)}
    </button>
  )
}
