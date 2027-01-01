import { Screen } from '@components/Screen'
import * as styles from '@components/notFoundScreen/notFound.css'
import { useTranslation } from '@localization/localize'
import React from 'react'
import { Link } from 'react-router'

const NotFoundScreen: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Screen
      title={t('notFound.title')}
      description={t('notFound.description')}
      className={styles.layout}
      headingClassName={styles.pageTitle}
    >
      <div className={styles.copy}>
        <span className={styles.code} aria-hidden="true">
          404
        </span>
        <p className={styles.message}>{t('notFound.description')}</p>
        <Link className={styles.back} to="/">
          {t('notFound.goHome')} <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className={styles.print} aria-hidden="true">
        <div className={styles.doorway} />
        <div className={styles.shadow} />
      </div>
    </Screen>
  )
}

export default NotFoundScreen
