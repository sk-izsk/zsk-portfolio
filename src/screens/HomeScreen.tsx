import * as homeStyles from '@components/home/home.css'
import { HomeStory } from '@components/home/HomeStory'
import { Screen } from '@components/Screen'
import { useTranslation } from '@localization/localize'
import React from 'react'

const HomeScreen: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Screen
      title={t('home.name')}
      seoTitle={t('home.seoTitle')}
      description={t('home.seoDescription')}
      path="/"
      className={homeStyles.screen}
      headingClassName={homeStyles.pageTitle}
    >
      <HomeStory />
    </Screen>
  )
}

export default HomeScreen
