import * as styles from '@components/contact/sheet.css'
import { Screen } from '@components/Screen'
import { useTranslation } from '@localization/localize'
import React from 'react'
import { Link } from 'react-router'

const NotFoundScreen: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Screen title={t('notFound.title')} description={t('notFound.description')}>
      <div className={styles.notFound}>
        <p className={styles.notFoundStamp} aria-hidden="true">
          {t('notFound.stamp')}
        </p>
        <p>{t('notFound.description')}</p>
        <p className={styles.notFoundLinks}>
          <Link to="/">{t('notFound.goHome')}</Link>
        </p>
      </div>
    </Screen>
  )
}

export default NotFoundScreen
