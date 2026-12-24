import { Screen } from '@components/Screen'
import { useTranslation } from '@localization/localize'
import { lead, links } from '@styles/layout.css'
import React from 'react'
import { Link } from 'react-router'

const NotFoundScreen: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Screen title={t('notFound.title')} description={t('notFound.description')}>
      <p className={lead}>{t('notFound.description')}</p>
      <p className={links}>
        <Link to="/">{t('notFound.goHome')}</Link>
      </p>
    </Screen>
  )
}

export default NotFoundScreen
