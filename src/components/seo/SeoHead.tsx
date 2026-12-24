import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { getPortfolioQuery } from '@services/api'
import { useQuery } from '@tanstack/react-query'
import { getPageUrl, getStructuredData, SHARE_IMAGE, SITE_NAME } from '@utils/structuredData'
import React from 'react'

interface SeoHeadProps {
  title: string
  description: string
  // Left out for pages that must not show up in search results.
  path?: string
}

// React moves these tags into the head of the page by itself.
export const SeoHead: React.FC<SeoHeadProps> = ({ title, description, path }) => {
  const { currentLanguage } = useLanguageSwitch()
  const { data } = useQuery(getPortfolioQuery(currentLanguage))
  const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`

  if (!path) {
    return (
      <>
        <title>{fullTitle}</title>
        <meta name="robots" content="noindex" />
      </>
    )
  }

  const url = getPageUrl(path, currentLanguage)

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="author" content={SITE_NAME} />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="en" href={getPageUrl(path, 'en')} />
      <link rel="alternate" hrefLang="fr" href={getPageUrl(path, 'fr')} />
      <link rel="alternate" hrefLang="x-default" href={getPageUrl(path, 'en')} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={currentLanguage === 'fr' ? 'fr_CA' : 'en_CA'} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={SHARE_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      {data ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            // A closing script tag inside a text would end the script early.
            __html: JSON.stringify(
              getStructuredData({ path, title, language: currentLanguage }, data),
            ).replaceAll('<', '\\u003c'),
          }}
        />
      ) : null}
    </>
  )
}
