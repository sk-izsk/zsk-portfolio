import { screen, screenState } from '@components/screen.css'
import { SeoHead } from '@components/seo/SeoHead'
import { usePortfolioStatus } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { visuallyHidden } from '@styles/layout.css'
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
  // The heading is hidden where the page draws its title on a canvas.
  headingClassName?: string
}

export const Screen: React.FC<ScreenProps> = ({
  title,
  seoTitle = title,
  description,
  path,
  className = screen,
  headingClassName = visuallyHidden,
  children,
}) => {
  const { t } = useTranslation()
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

  return (
    <section className={className}>
      <SeoHead title={seoTitle} description={description} path={path} />
      {/* The visible title is drawn on a canvas, which only people who see it can read. */}
      <h1 ref={headingRef} className={headingClassName} tabIndex={-1}>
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
