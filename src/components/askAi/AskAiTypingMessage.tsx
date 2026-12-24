import * as styles from '@components/askAi/askAi.css'
import { useTranslation } from '@localization/localize'
import React from 'react'

export const AskAiTypingMessage: React.FC = () => {
  const { t } = useTranslation()

  return (
    <div className={styles.message}>
      <span className={styles.messageName}>{t('askAi.assistantName')}</span>
      <div className={styles.typing} role="img" aria-label={t('askAi.typing')}>
        <span className={styles.typingDot} />
        <span className={styles.typingDot} />
        <span className={styles.typingDot} />
      </div>
    </div>
  )
}
