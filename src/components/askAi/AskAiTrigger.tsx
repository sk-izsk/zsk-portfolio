import { AskAiTeaser } from '@components/askAi/AskAiTeaser'
import * as styles from '@components/askAi/askAiTrigger.css'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { Sparkles } from 'lucide-react'
import React, { type RefObject } from 'react'

interface AskAiTriggerProps {
  triggerRef: RefObject<HTMLButtonElement | null>
  isCloseShape: boolean
  onClick: () => void
}

export const AskAiTrigger: React.FC<AskAiTriggerProps> = ({
  triggerRef,
  isCloseShape,
  onClick,
}) => {
  const { t } = useTranslation()
  const isOpen = useAskAiWidgetStore((state) => state.isOpen)
  const isButtonHidden = useAskAiWidgetStore((state) => state.isButtonHidden)
  const hasOpened = useAskAiWidgetStore((state) => state.hasOpened)

  return (
    <div
      className={styles.triggerWrap}
      data-open={isCloseShape || undefined}
      data-hidden={(isButtonHidden && !isCloseShape) || undefined}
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
        type="button"
        onClick={onClick}
        aria-expanded={isOpen}
        aria-label={isOpen ? t('askAi.closeChat') : t('askAi.openChat')}
      >
        <span className={styles.triggerLabel}>
          <Sparkles size={15} aria-hidden="true" />
          <span>{t('askAi.triggerLabel')}</span>
        </span>
      </button>
    </div>
  )
}
