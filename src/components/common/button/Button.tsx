import { button } from '@components/common/button/button.css'
import { cx } from '@utils/cn'
import React from 'react'

type ButtonProps =
  | (React.ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' })
  | (React.AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a'; href: string })

export const Button: React.FC<ButtonProps> = (props) => {
  if (props.as === 'a') {
    const { as: _as, className, children, ...rest } = props

    return (
      <a {...rest} className={cx(button, className)}>
        {children}
      </a>
    )
  }

  const { as: _as, className, children, ...rest } = props

  return (
    <button {...rest} className={cx(button, className)}>
      {children}
    </button>
  )
}
