import type { AskAiSubmitHandler, ChatMessage } from '@app-types/askAi'
import { AskAiComposer } from '@components/askAi/AskAiComposer'
import { AskAiMessageItem } from '@components/askAi/AskAiMessageItem'
import { AskAiSuggestionCards } from '@components/askAi/AskAiSuggestionCards'
import { AskAiTypingMessage } from '@components/askAi/AskAiTypingMessage'
import * as styles from '@components/askAi/askAi.css'
import { useTranslation } from '@localization/localize'
import { formatResetTime, getAskAiSuggestions } from '@utils/askAi'
import React, { useLayoutEffect, useRef, useState } from 'react'

interface AskAiChatPanelProps {
  prompts: string[]
  message: string
  messages: ChatMessage[]
  status: string
  isSending: boolean
  activeMessage: ChatMessage | null
  canRetry: boolean
  onRetry: () => Promise<void>
  onCancel: () => void
  isCheckingUsage: boolean
  isLimitReached: boolean
  resetInSeconds: number
  onMessageChange: (value: string) => void
  onSubmit: AskAiSubmitHandler
}

export const AskAiChatPanel: React.FC<AskAiChatPanelProps> = ({
  prompts,
  message,
  messages,
  status,
  isSending,
  activeMessage,
  canRetry,
  onRetry,
  onCancel,
  isCheckingUsage,
  isLimitReached,
  resetInSeconds,
  onMessageChange,
  onSubmit,
}) => {
  const { t } = useTranslation()
  const activeSuggestions = getAskAiSuggestions(prompts, messages, isSending)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const followRef = useRef(true)
  const [atBottom, setAtBottom] = useState(true)

  useLayoutEffect(() => {
    const container = containerRef.current
    if (container && followRef.current) {
      container.scrollTop = container.scrollHeight
    }
  }, [messages, activeMessage?.text, isSending])

  const onScroll = () => {
    const container = containerRef.current
    if (!container) {
      return
    }
    const near = container.scrollHeight - container.scrollTop - container.clientHeight < 80
    followRef.current = near
    setAtBottom(near)
  }
  const jumpToLatest = () => {
    followRef.current = true
    setAtBottom(true)
    const container = containerRef.current
    if (container) {
      container.scrollTop = container.scrollHeight
    }
  }

  const submitMessage: AskAiSubmitHandler = (text) => {
    jumpToLatest()
    return onSubmit(text)
  }

  return (
    <div className={styles.chatPanel}>
      <div ref={containerRef} onScroll={onScroll} className={styles.messages} aria-busy={isSending}>
        {messages.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyBody}>{t('askAi.emptyBody')}</p>
            <AskAiSuggestionCards
              label={t('askAi.suggestions')}
              prompts={prompts}
              disabled={isLimitReached}
              onSubmit={submitMessage}
            />
          </div>
        ) : (
          <>
            {messages.map((item) => (
              <AskAiMessageItem key={item.id} item={item} />
            ))}
            {activeMessage ? <AskAiMessageItem item={activeMessage} streaming /> : null}
            {isSending && !activeMessage ? <AskAiTypingMessage /> : null}
            {canRetry && !isSending ? (
              <div className={styles.retryNotice}>
                <p role="status">{status}</p>
                <button
                  type="button"
                  className={styles.textButton}
                  disabled={isLimitReached}
                  onClick={() => {
                    jumpToLatest()
                    void onRetry()
                  }}
                >
                  {t('askAi.retry')}
                </button>
              </div>
            ) : null}
            {activeSuggestions.length ? (
              <AskAiSuggestionCards
                label={t('askAi.suggestions')}
                prompts={activeSuggestions}
                disabled={isLimitReached}
                onSubmit={submitMessage}
              />
            ) : null}
          </>
        )}
      </div>

      {!atBottom ? (
        <button type="button" className={styles.jumpButton} onClick={jumpToLatest}>
          {t('askAi.jumpToLatest')}
        </button>
      ) : null}
      <AskAiComposer
        message={message}
        isSending={isSending}
        disabled={isLimitReached}
        onMessageChange={onMessageChange}
        onSubmit={submitMessage}
        onCancel={onCancel}
      />
      {isLimitReached ? (
        <p className={styles.status} role="status">
          {t('askAi.limitReached')}
          {resetInSeconds > 0
            ? ` ${t('askAi.resetsIn', { time: formatResetTime(resetInSeconds) })}.`
            : null}
        </p>
      ) : (
        <div className={styles.status} role="status">
          {canRetry && !isSending
            ? ''
            : status || (isCheckingUsage ? t('askAi.checkingUsage') : '')}
        </div>
      )}
    </div>
  )
}
