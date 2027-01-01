import { AskAiTeaser } from '@components/askAi/AskAiTeaser'
import * as styles from '@components/askAi/askAiTrigger.css'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { X } from 'lucide-react'
import React, { type RefObject } from 'react'

interface AskAiTriggerProps {
  triggerRef: RefObject<HTMLButtonElement | null>
  onClick: () => void
}

export const AskAiTrigger: React.FC<AskAiTriggerProps> = ({ triggerRef, onClick }) => {
  const { t } = useTranslation()
  const isOpen = useAskAiWidgetStore((state) => state.isOpen)
  const isButtonHidden = useAskAiWidgetStore((state) => state.isButtonHidden)
  const hasOpened = useAskAiWidgetStore((state) => state.hasOpened)

  return (
    <div
      className={styles.triggerWrap}
      data-open={isOpen || undefined}
      data-hidden={(isButtonHidden && !isOpen) || undefined}
    >
      {hasOpened ? null : (
        <AskAiTeaser
          questions={[t('askAi.prompts.aiProjects'), t('askAi.prompts.reactNative')]}
          onOpen={onClick}
        />
      )}
      <button
        ref={triggerRef}
        className={styles.trigger}
        data-open={isOpen || undefined}
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-label={isOpen ? t('askAi.closeChat') : t('askAi.openChat')}
      >
        <span className={styles.fill} aria-hidden="true" />
        <span className={styles.triggerLabel}>{t('askAi.triggerLabel')}</span>
        <X className={styles.triggerClose} size={22} aria-hidden="true" />
      </button>
    </div>
  )
}
