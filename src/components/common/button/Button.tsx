import * as styles from '@components/common/button/button.css'
import { cx } from '@utils/cn'
import React from 'react'
import { Link, type LinkProps } from 'react-router'

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost'

type SharedProps = {
  variant?: ButtonVariant
  className?: string
  children?: React.ReactNode
}

type ButtonProps =
  | (React.ButtonHTMLAttributes<HTMLButtonElement> & SharedProps & { as?: 'button' })
  | (React.AnchorHTMLAttributes<HTMLAnchorElement> & SharedProps & { as: 'a'; href: string })
  | (LinkProps & SharedProps & { as: 'link' })

export const Button: React.FC<ButtonProps> = (props) => {
  const variantClass = styles.variant[props.variant ?? 'primary']

  if (props.as === 'a') {
    const { as: _as, variant: _variant, className, children, ...rest } = props

    return (
      <a {...rest} className={cx(styles.button, variantClass, className)}>
        <span className={styles.buttonLabel}>{children}</span>
      </a>
    )
  }

  if (props.as === 'link') {
    const { as: _as, variant: _variant, className, children, ...rest } = props

    return (
      <Link {...rest} className={cx(styles.button, variantClass, className)}>
        <span className={styles.buttonLabel}>{children}</span>
      </Link>
    )
  }

  const { as: _as, variant: _variant, className, children, ...rest } = props

  return (
    <button {...rest} className={cx(styles.button, variantClass, className)}>
      <span className={styles.buttonLabel}>{children}</span>
    </button>
  )
}
