import type { ChatMessage } from '@app-types/askAi'
import { AskAiMarkdown } from '@components/askAi/AskAiMarkdown'
import * as styles from '@components/askAi/askAi.css'
import { CopyButton } from '@components/common/CopyButton'
import { useTranslation } from '@localization/localize'
import { cx } from '@utils/cn'
import { formatAskAiProvider } from '@utils/askAi'
import React, { useState } from 'react'

const COLLAPSE_AFTER = 900

interface AskAiMessageItemProps {
  item: ChatMessage
  streaming?: boolean
}

export const AskAiMessageItem = React.memo(function AskAiMessageItem({
  item,
  streaming = false,
}: AskAiMessageItemProps) {
  const { t } = useTranslation()
  const isUser = item.role === 'user'
  const providerLabel = isUser ? null : formatAskAiProvider(item.provider, item.cached)
  const [expanded, setExpanded] = useState(false)
  const isCollapsible = !streaming && item.text.length > COLLAPSE_AFTER
  const showPlainPreview = isUser && isCollapsible && !expanded
  const visibleText =
    isCollapsible && !expanded ? `${item.text.slice(0, COLLAPSE_AFTER).trim()}...` : item.text

  return (
    <div className={cx(styles.message, isUser && styles.userMessage)}>
      <div className={styles.messageMeta}>
        <span className={styles.messageName}>
          {isUser ? t('askAi.userName') : t('askAi.assistantName')}
        </span>
        {providerLabel ? <span>{providerLabel}</span> : null}
        <CopyButton className={styles.copyButton} text={item.text} label={t('askAi.copy')} />
      </div>
      <div
        className={cx(
          styles.messageText,
          isUser && styles.userText,
          streaming && styles.streamingText,
        )}
      >
        {showPlainPreview ? (
          <span className={styles.plainMessagePreview}>{visibleText}</span>
        ) : (
          <AskAiMarkdown streaming={streaming || (isCollapsible && !expanded)}>
            {visibleText}
          </AskAiMarkdown>
        )}
      </div>
      {!isUser && item.incomplete && !streaming ? (
        <p className={styles.incomplete}>{t('askAi.incomplete')}</p>
      ) : null}
      {isCollapsible ? (
        <button
          className={styles.textButton}
          type="button"
          onClick={() => setExpanded((current) => !current)}
        >
          {t(expanded ? 'askAi.showLess' : 'askAi.showMore')}
        </button>
      ) : null}
      {!isUser && item.sources.length ? (
        <details>
          <summary className={styles.sourceSummary}>{t('askAi.evidence')}</summary>
          <p className={styles.sourceList}>{item.sources.join(', ')}</p>
        </details>
      ) : null}
    </div>
  )
})
