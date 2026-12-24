import { tip } from '@components/home/home.css'
import type { AppLanguage } from '@localization/index'
import { useTranslation } from '@localization/localize'
import { dayLevels, getDate } from '@utils/homeDays'
import React from 'react'

interface HomeDayTipProps {
  day: number
  x: number
  y: number
  language: AppLanguage
}

const getActivity = (level: number) => {
  if (!level) {
    return 'quiet'
  }

  return level > 2 ? 'busy' : 'active'
}

export const HomeDayTip: React.FC<HomeDayTipProps> = ({ day, x, y, language }) => {
  const { t } = useTranslation()
  const date = new Intl.DateTimeFormat(`${language}-CA`, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(getDate(day))

  return (
    <div className={tip} style={{ left: `min(${x + 14}px, 100% - 270px)`, top: y - 38 }}>
      {date}, {t(`home.activity.${getActivity(dayLevels[day])}`)}
    </div>
  )
}
