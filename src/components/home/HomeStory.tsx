import * as styles from '@components/home/home.css'
import { HomeDayTip } from '@components/home/HomeDayTip'
import { HomeDayKey } from '@components/home/HomeDayKey'
import { HomeOpening } from '@components/home/HomeOpening'
import { buttonLabel } from '@components/common/button/button.css'
import { useHomeScene } from '@hooks/home/useHomeScene'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useContactInfo } from '@hooks/usePortfolioData'
import { useTranslation } from '@localization/localize'
import { cx } from '@utils/cn'
import { activeDayCount, lastDay, yearCount } from '@utils/homeDays'
import { HOME_STEPS } from '@utils/homeScene'
import React, { useRef } from 'react'

export const HomeStory: React.FC = () => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const { trackRef, canvasRef, openingRef, titleRef, look, step, labels, pointedDay, goToStep } =
    useHomeScene()
  const contact = useContactInfo()
  // Between two steps no text shows, and the button still has to know where it goes next.
  const lastStep = useRef(0)
  const formatNumber = new Intl.NumberFormat(`${currentLanguage}-CA`).format

  const goToNextStep = () => {
    lastStep.current = Math.min(HOME_STEPS - 1, (step ?? lastStep.current) + 1)
    goToStep(lastStep.current)
  }

  const texts = [
    { title: t(`home.${look}.title`), body: t(`home.${look}.body`) },
    {
      title: t('home.days.title', { days: formatNumber(activeDayCount) }),
      body: t(`home.${look}.days`, { years: yearCount }),
    },
    { title: t('home.jobs.title'), body: t('home.jobs.body') },
    { title: t('home.next.title'), body: t('home.next.body') },
  ]

  return (
    <div ref={trackRef} className={styles.track}>
      <div className={styles.stage}>
        <canvas
          ref={canvasRef}
          className={styles.canvas}
          role="img"
          aria-label={t(`home.${look}.picture`, { days: formatNumber(lastDay + 1) })}
        />
        <div aria-hidden="true">
          {labels.map((label) => (
            <span
              key={`${label.step}-${label.text}`}
              className={cx(styles.label, label.align === 'end' && styles.labelEnd)}
              style={{ left: label.x, top: label.y, opacity: label.step === step ? 1 : 0 }}
            >
              {label.text}
            </span>
          ))}
        </div>
        {texts.map(({ title, body }, index) => (
          <div key={title} className={cx(styles.text, index === step && styles.textShown)}>
            <h2
              ref={index === 0 ? titleRef : undefined}
              className={index === 0 ? styles.mainTitle : styles.title}
            >
              {title}
            </h2>
            <p className={styles.body}>{body}</p>
            {index === 1 ? <HomeDayKey /> : null}
            {index === HOME_STEPS - 1 && contact ? (
              <a
                className={styles.email}
                data-magnet=""
                href={`mailto:${contact.email}`}
                // Reached with the Tab key, the link brings its own text into view.
                onFocus={() => step !== index && goToStep(index)}
              >
                <span className={buttonLabel} data-magnet-label="">
                  {t('home.next.email', { email: contact.email })}
                </span>
              </a>
            ) : null}
          </div>
        ))}
        {step === HOME_STEPS - 1 ? null : (
          <button className={styles.cue} type="button" data-magnet="" onClick={goToNextStep}>
            <span className={styles.cueDot} aria-hidden="true" />
            <span className={styles.cueLong} data-magnet-label="">
              {t(`home.${look}.cue`)}
            </span>
            <span className={styles.cueShort}>{t('home.scroll')}</span>
          </button>
        )}
        {pointedDay ? <HomeDayTip {...pointedDay} language={currentLanguage} /> : null}
      </div>
      <HomeOpening ref={openingRef} />
    </div>
  )
}
