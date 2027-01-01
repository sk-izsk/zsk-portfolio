import * as styles from '@components/screen.css'
import { SeoHead } from '@components/seo/SeoHead'
import { usePortfolioStatus } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import type { PropsWithChildren } from 'react'
import React, { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router'

interface ScreenProps extends PropsWithChildren {
  title: string
  // What the browser tab says, when that differs from the title on the page.
  seoTitle?: string
  description: string
  // Without the language. A page without a path stays out of search results.
  path?: string
  // Optional monospace dossier index shown above the visible h1.
  eyebrow?: string
  className?: string
  headingClassName?: string
  // When true, the screen renders its own visible h1 inside children (e.g., Home hero).
  customHeading?: boolean
}

export const Screen: React.FC<ScreenProps> = ({
  title,
  seoTitle = title,
  description,
  path,
  eyebrow,
  className = styles.screen,
  headingClassName = styles.pageHeading,
  customHeading = false,
  children,
}) => {
  const { t } = useTranslation()
  const status = usePortfolioStatus()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { key, hash } = useLocation()
  const isFirstPage = useRef(key === 'default')
  const hasTarget = useRef(Boolean(hash))

  useLayoutEffect(() => {
    if (!isFirstPage.current && !hasTarget.current) {
      window.scrollTo(0, 0)
    }
  }, [])

  // Moves focus on client-side route transitions so screen readers announce the new page.
  useEffect(() => {
    if (!isFirstPage.current) {
      if (headingRef.current) {
        headingRef.current.focus({ preventScroll: true })
      } else {
        document.querySelector('h1')?.focus({ preventScroll: true })
      }
    }
  }, [])

  return (
    <section className={className}>
      <SeoHead title={seoTitle} description={description} path={path} />
      {customHeading ? null : (
        <header className={styles.pageHeader}>
          {eyebrow ? <p className={styles.pageEyebrow}>{eyebrow}</p> : null}
          <h1 ref={headingRef} className={headingClassName} tabIndex={-1}>
            {title}
          </h1>
        </header>
      )}
      {status === 'success' ? (
        children
      ) : (
        <p className={styles.screenState} role="status">
          {t(status === 'error' ? 'common.pageLoadError' : 'common.loading')}
        </p>
      )}
    </section>
  )
}
