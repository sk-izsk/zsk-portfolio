import { AboutIntro } from '@components/about/AboutIntro'
import { EducationList } from '@components/about/EducationList'
import { Fixes } from '@components/about/fixes/Fixes'
import { ImprovementsTable } from '@components/about/ImprovementsTable'
import { ServiceList } from '@components/about/ServiceList'
import { SkillList } from '@components/about/SkillList'
import { WorkHistory } from '@components/about/WorkHistory'
import { Screen } from '@components/Screen'
import { useTranslation } from '@localization/localize'
import React from 'react'

const AboutScreen: React.FC = () => {
  const { t } = useTranslation()

  return (
    <Screen
      title={t('about.title')}
      description={t('about.seoDescription')}
      path="/about"
      eyebrow={t('about.eyebrow')}
    >
      <AboutIntro />
      <Fixes />
      <ImprovementsTable />
      <WorkHistory />
      <ServiceList />
      <SkillList />
      <EducationList />
    </Screen>
  )
}

export default AboutScreen
