import { BlogBlocks } from '@components/blog/BlogBlocks'
import * as styles from '@components/blog/blog.css'
import { Screen } from '@components/Screen'
import { useBlogPosts, useContactInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import React from 'react'

const BlogScreen: React.FC = () => {
  const { t } = useTranslation()
  const posts = useBlogPosts()
  const blog = useContactInfo()?.social.blog

  return (
    <Screen title={t('blog.title')} description={t('blog.seoDescription')} path="/blog">
      <p className={styles.intro}>{t('blog.intro')}</p>
      {blog ? (
        <p className={styles.archiveLink}>
          <a href={blog.url} target="_blank" rel="noopener">
            {t('blog.all', { site: blog.label })}
          </a>
        </p>
      ) : null}
      {posts ? <BlogBlocks posts={posts} /> : null}
    </Screen>
  )
}

export default BlogScreen
