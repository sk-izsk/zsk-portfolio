import { HomeIntro } from '@components/home/HomeIntro'
import { Screen } from '@components/Screen'
import { useTranslation } from '@localization/localize'
import React from 'react'

const HomeScreen: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Screen
      title={t('home.title')}
      seoTitle={t('home.seoTitle')}
      description={t('home.seoDescription')}
      path="/"
    >
      <HomeIntro />
    </Screen>
  )
}

export default HomeScreen
