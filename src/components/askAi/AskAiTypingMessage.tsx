import * as styles from '@components/askAi/askAi.css'
import { useTranslation } from '@localization/localize'
import React from 'react'

const DOOR_COUNT = 3

export const AskAiTypingMessage: React.FC = () => {
  const { t } = useTranslation()

  return (
    <div className={styles.typing} role="img" aria-label={t('askAi.typing')}>
      {Array.from({ length: DOOR_COUNT }, (_, index) => (
        <span key={index} className={styles.typingDoor}>
          <span className={styles.typingLeaf} />
        </span>
      ))}
    </div>
  )
}
