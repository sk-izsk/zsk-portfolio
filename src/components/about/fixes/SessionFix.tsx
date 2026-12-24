import * as styles from '@components/about/fixes/fixes.css'
import { SESSION_SECONDS, useSessionDemo } from '@hooks/about/useSessionDemo'
import { useTranslation } from '@localization/localize'
import { cx } from '@utils/cn'
import React, { useRef } from 'react'

const RADIUS = 82
const DIAL_LENGTH = Math.PI * 2 * RADIUS
const WARNING_SECONDS = 4

export const SessionFix: React.FC = () => {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const { secondsLeft, renewals, signIn } = useSessionDemo(ref)
  const isSignedIn = secondsLeft > 0

  return (
    <div ref={ref} className={cx(styles.rig, styles.session)}>
      <svg className={styles.dial} viewBox="0 0 200 200" aria-hidden="true">
        <circle className={styles.dialTrack} cx="100" cy="100" r={RADIUS} />
        <circle
          className={cx(styles.dialArc, secondsLeft < WARNING_SECONDS && styles.dialArcLow)}
          cx="100"
          cy="100"
          r={RADIUS}
          strokeDasharray={DIAL_LENGTH}
          strokeDashoffset={DIAL_LENGTH * (1 - secondsLeft / SESSION_SECONDS)}
          transform="rotate(-90 100 100)"
        />
        <text className={styles.dialText} x="100" y="117" textAnchor="middle">
          {Math.ceil(secondsLeft)}
        </text>
      </svg>
      <div>
        <p className={styles.state} role="status">
          {t(isSignedIn ? 'about.fixes.sessions.signedIn' : 'about.fixes.sessions.signedOut')}
        </p>
        <p className={styles.note}>{t('about.fixes.sessions.renewals', { count: renewals })}</p>
        {isSignedIn ? null : (
          <button className={styles.lightButton} type="button" onClick={signIn}>
            {t('about.fixes.sessions.signIn')}
          </button>
        )}
      </div>
    </div>
  )
}
