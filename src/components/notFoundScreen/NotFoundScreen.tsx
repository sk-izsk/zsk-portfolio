import { Button } from '@components/common/button/Button'
import * as styles from '@components/notFoundScreen/notFoundScreen.css'
import { Screen } from '@components/Screen'
import { useTranslation } from '@localization/localize'
import React from 'react'

const NotFoundScreen: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Screen title={t('notFound.title')} description={t('notFound.description')} eyebrow="ERR / 404">
      <div className={styles.card}>
        <span className={styles.code}>HTTP 404</span>
        <p className={styles.message}>{t('notFound.description')}</p>
        <div className={styles.actions}>
          <Button as="link" to="/" variant="primary">
            {t('notFound.goHome')}
          </Button>
          <Button as="link" to="/projects" variant="secondary">
            {t('topBar.nav.projects')}
          </Button>
        </div>
      </div>
    </Screen>
  )
}

export default NotFoundScreen
