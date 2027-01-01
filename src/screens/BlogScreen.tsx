import * as styles from '@components/blog/blog.css'
import { BlogBlocks } from '@components/blog/BlogBlocks'
import { Screen } from '@components/Screen'
import { useBlogPosts, useContactInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { ExternalLink } from 'lucide-react'
import React from 'react'

const BlogScreen: React.FC = () => {
  const { t } = useTranslation()
  const posts = useBlogPosts()
  const blog = useContactInfo()?.social.blog

  return (
    <Screen
      title={t('blog.title')}
      eyebrow={t('blog.eyebrow')}
      description={t('blog.seoDescription')}
      path="/blog"
    >
      <div className={styles.introBar}>
        <p className={styles.introText}>{t('blog.intro')}</p>
        {blog ? (
          <a href={blog.url} target="_blank" rel="noopener" className={styles.externalLink}>
            <span>{t('blog.all', { site: blog.label })}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : null}
      </div>
      {posts ? <BlogBlocks posts={posts} /> : null}
    </Screen>
  )
}

export default BlogScreen
