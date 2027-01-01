import * as styles from '@components/askAi/askAi.css'
import { useTranslation } from '@localization/localize'
import { formatResetTime } from '@utils/askAi'
import { Loader2 } from 'lucide-react'
import type { PropsWithChildren } from 'react'
import React from 'react'

interface AskAiHeroProps extends PropsWithChildren {
  remaining: number | undefined
  rateLimitEnabled?: boolean
  resetInSeconds: number
  isLoading: boolean
}

export const AskAiHero: React.FC<AskAiHeroProps> = ({
  remaining,
  rateLimitEnabled,
  resetInSeconds,
  isLoading,
  children,
}) => {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.headerRow}>
        <h2 className={styles.heroTitle}>{t('askAi.heroTitle')}</h2>
        {children}
      </div>
      <span className={styles.meter} aria-live="polite">
        {rateLimitEnabled === false ? (
          t('askAi.unlimited')
        ) : remaining === undefined && !isLoading ? (
          t('askAi.usageUnavailable')
        ) : (
          <>
            {t('askAi.remaining')}
            <strong>
              {isLoading ? (
                <Loader2
                  className={styles.meterSpinner}
                  size={13}
                  aria-label={t('askAi.checkingUsage')}
                />
              ) : (
                remaining
              )}
            </strong>
          </>
        )}
        {rateLimitEnabled !== false && remaining === 0 && resetInSeconds > 0 ? (
          <span>{t('askAi.resetsIn', { time: formatResetTime(resetInSeconds) })}</span>
        ) : null}
      </span>
    </header>
  )
}
