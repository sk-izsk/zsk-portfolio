import { AskAiChatPanel } from '@components/askAi/AskAiChatPanel'
import { AskAiHero } from '@components/askAi/AskAiHero'
import * as styles from '@components/askAi/askAi.css'
import { Button } from '@components/common/button/Button'
import { useAskAiChat } from '@hooks/askAi/useAskAiChat'
import { useAskAiUsage } from '@hooks/askAi/useAskAiUsage'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import React from 'react'

interface AskAiContentProps {
  onClose: () => void
}

export const AskAiContent: React.FC<AskAiContentProps> = ({ onClose }) => {
  const { t } = useTranslation()
  const prompts = [
    t('askAi.prompts.reactProjects'),
    t('askAi.prompts.fullStack'),
    t('askAi.prompts.aiProjects'),
    t('askAi.prompts.reactNative'),
  ]
  const isOpen = useAskAiWidgetStore((state) => state.isOpen)
  const usage = useAskAiUsage(isOpen)
  const resetInSeconds = usage.data?.reset_in_seconds ?? 0
  const chat = useAskAiChat({
    error: t('askAi.error'),
    connecting: t('askAi.connecting'),
    stopped: t('askAi.stopped'),
    timeout: t('askAi.timeout'),
    complete: t('askAi.complete'),
    offline: t('askAi.offline'),
    rateLimited: t('askAi.rateLimited'),
    resetLabel: (time) => t('askAi.resetsIn', { time }),
  })

  return (
    <div className={styles.shell}>
      <AskAiHero
        remaining={usage.data?.remaining}
        rateLimitEnabled={usage.data?.rate_limit_enabled}
        resetInSeconds={resetInSeconds}
        isLoading={usage.isLoading}
      >
        <Button type="button" onClick={onClose}>
          {t('askAi.close')}
        </Button>
      </AskAiHero>
      <AskAiChatPanel
        prompts={prompts}
        message={chat.message}
        messages={chat.messages}
        status={chat.status}
        isSending={chat.isSending}
        activeMessage={chat.activeMessage}
        canRetry={chat.retryPrompt !== null}
        onRetry={chat.retry}
        onCancel={chat.cancel}
        isCheckingUsage={usage.isLoading}
        isLimitReached={usage.data?.allowed === false}
        resetInSeconds={resetInSeconds}
        onMessageChange={chat.setMessage}
        onSubmit={chat.submitMessage}
      />
    </div>
  )
}
