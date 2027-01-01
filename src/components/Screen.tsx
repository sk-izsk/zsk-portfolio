import { screen, screenState } from '@components/screen.css'
import { SeoHead } from '@components/seo/SeoHead'
import { usePortfolioStatus } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import type { PropsWithChildren, ReactNode } from 'react'
import React, { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router'

interface ScreenProps extends PropsWithChildren {
  title: string
  // Content inside the heading when it is more than plain text.
  heading?: ReactNode
  // Sits above the heading, such as a link back to a list.
  beforeHeading?: ReactNode
  // What the browser tab says, when that differs from the title on the page.
  seoTitle?: string
  description: string
  // Without the language. A page without a path stays out of search results.
  path?: string
  className?: string
  headingClassName?: string
}

export const Screen: React.FC<ScreenProps> = ({
  title,
  heading,
  beforeHeading,
  seoTitle = title,
  description,
  path,
  className = screen,
  headingClassName,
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
      {beforeHeading}
      <h1 ref={headingRef} className={headingClassName} tabIndex={-1}>
        {heading ?? title}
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
