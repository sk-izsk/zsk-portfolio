import type { AskAiSubmitHandler } from '@app-types/askAi'
import { AskAiComposerTextarea } from '@components/askAi/AskAiComposerTextarea'
import * as styles from '@components/askAi/askAi.css'
import { useTranslation } from '@localization/localize'
import { Send, Square } from 'lucide-react'
import React from 'react'

interface AskAiComposerProps {
  message: string
  isSending: boolean
  disabled: boolean
  onMessageChange: (value: string) => void
  onSubmit: AskAiSubmitHandler
  onCancel: () => void
}

export const AskAiComposer: React.FC<AskAiComposerProps> = ({
  message,
  isSending,
  disabled,
  onMessageChange,
  onSubmit,
  onCancel,
}) => {
  const { t } = useTranslation()
  const submitCurrentMessage = () => {
    const text = message.trim()
    if (!text || isSending || disabled) {
      return
    }

    void onSubmit(text)
  }

  return (
    <form
      className={styles.composer}
      onSubmit={(event) => {
        event.preventDefault()
        submitCurrentMessage()
      }}
    >
      <AskAiComposerTextarea
        message={message}
        disabled={disabled}
        onMessageChange={onMessageChange}
        onSubmit={submitCurrentMessage}
      />
      <button
        className={styles.sendButton}
        type={isSending ? 'button' : 'submit'}
        onClick={isSending ? onCancel : undefined}
        disabled={!isSending && (disabled || !message.trim())}
        aria-label={t(isSending ? 'askAi.stop' : 'askAi.send')}
      >
        {isSending ? <Square size={19} aria-hidden /> : <Send size={19} aria-hidden />}
      </button>
    </form>
  )
}
