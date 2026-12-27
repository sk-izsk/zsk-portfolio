import { getSheetNumber } from '@components/frame/sheets'
import * as styles from '@components/frame/frame.css'
import { screen, screenState } from '@components/screen.css'
import { SeoHead } from '@components/seo/SeoHead'
import { usePage } from '@hooks/usePage'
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
  className?: string
}

export const Screen: React.FC<ScreenProps> = ({
  title,
  seoTitle = title,
  description,
  path,
  className = screen,
  children,
}) => {
  const { t } = useTranslation()
  const { id } = usePage()
  const status = usePortfolioStatus()
  const headingRef = useRef<HTMLHeadingElement>(null)
  // The router gives the first page of a visit this key. There, focus belongs to the browser.
  const { key, hash } = useLocation()
  const isFirstPage = useRef(key === 'default')
  // A link to a part of the page scrolls there itself.
  const hasTarget = useRef(Boolean(hash))

  useLayoutEffect(() => {
    if (!isFirstPage.current && !hasTarget.current) {
      window.scrollTo(0, 0)
    }
  }, [])

  // Tells screen reader users that the page changed.
  useEffect(() => {
    if (!isFirstPage.current) {
      headingRef.current?.focus({ preventScroll: true })
    }
  }, [])

  const number = getSheetNumber(id)

  return (
    <section className={className}>
      <SeoHead title={seoTitle} description={description} path={path} />
      <h1 ref={headingRef} className={styles.screenTitle} tabIndex={-1}>
        {number ? (
          <span className={styles.screenTitleNumber} aria-hidden="true">
            {number}
          </span>
        ) : null}
        {title}
      </h1>
      {status === 'success' ? (
        children
      ) : (
        <p className={screenState} role="status">
          {t(status === 'error' ? 'common.pageLoadError' : 'common.loading')}
        </p>
      )}
    </section>
  )
}
