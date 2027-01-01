import * as styles from '@components/home/hallway.css'
import { Hallway } from '@components/home/Hallway'
import { Screen } from '@components/Screen'
import { useTranslation } from '@localization/localize'
import React from 'react'

const HomeScreen: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Screen
      className={styles.hall}
      headingClassName={styles.sayTitle}
      title={t('home.title')}
      seoTitle={t('home.seoTitle')}
      description={t('home.seoDescription')}
      path="/"
    >
      <Hallway />
    </Screen>
  )
}

export default HomeScreen
