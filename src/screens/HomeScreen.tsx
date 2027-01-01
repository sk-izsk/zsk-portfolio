import { CareerWritingSplit } from '@components/home/CareerWritingSplit'
import { FeaturedWork } from '@components/home/FeaturedWork'
import { HomeContactPlate } from '@components/home/HomeContactPlate'
import { HomeHero } from '@components/home/HomeHero'
import { ImpactStrip } from '@components/home/ImpactStrip'
import { LiveBenchStrip } from '@components/home/LiveBenchStrip'
import { homeScreen } from '@components/screen.css'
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
      className={homeScreen}
      customHeading
    >
      <HomeHero />
      <ImpactStrip />
      <FeaturedWork />
      <LiveBenchStrip />
      <CareerWritingSplit />
      <HomeContactPlate />
    </Screen>
  )
}

export default HomeScreen
