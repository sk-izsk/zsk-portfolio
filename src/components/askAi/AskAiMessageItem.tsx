import type { ChatMessage } from '@app-types/askAi'
import { AskAiMarkdown } from '@components/askAi/AskAiMarkdown'
import * as styles from '@components/askAi/askAi.css'
import { CopyButton } from '@components/common/CopyButton'
import { useLanguageSwitch } from '@hooks/useLanguageSwitch'
import { useTranslation } from '@localization/localize'
import { getLocalizedPath } from '@routes/paths'
import { formatAskAiProvider, getAskAiSourcePath, isExternalAskAiSource } from '@utils/askAi'
import { cx } from '@utils/cn'
import React, { useState } from 'react'
import { Link } from 'react-router'

const COLLAPSE_AFTER = 900

interface AskAiMessageItemProps {
  item: ChatMessage
  streaming?: boolean
}

export const AskAiMessageItem: React.FC<AskAiMessageItemProps> = ({ item, streaming = false }) => {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguageSwitch()
  const isUser = item.role === 'user'
  const providerLabel = isUser ? null : formatAskAiProvider(item.provider, item.cached)
  const [expanded, setExpanded] = useState(false)
  const isCollapsible = !streaming && item.text.length > COLLAPSE_AFTER
  const showPlainPreview = isUser && isCollapsible && !expanded
  const visibleText =
    isCollapsible && !expanded ? `${item.text.slice(0, COLLAPSE_AFTER).trim()}...` : item.text

  return (
    <div className={cx(styles.message, isUser && styles.userMessage)}>
      <div
        className={cx(
          styles.messageText,
          !isUser && styles.assistantText,
          isUser && styles.userText,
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
      {!isUser && item.sources.length ? (
        <ul className={styles.sourceList} aria-label={t('askAi.evidence')}>
          {item.sources.map((source) => (
            <li key={source}>
              {isExternalAskAiSource(source) ? (
                <a className={styles.sourceLink} href={source} target="_blank" rel="noreferrer">
                  {source}
                </a>
              ) : (
                <Link
                  className={styles.sourceLink}
                  to={getLocalizedPath(getAskAiSourcePath(source), currentLanguage)}
                >
                  {source}
                </Link>
              )}
            </li>
          ))}
        </ul>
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
      <div className={styles.messageMeta}>
        {providerLabel ? <span>{providerLabel}</span> : null}
        <CopyButton className={styles.copyButton} text={item.text} label={t('askAi.copy')} />
      </div>
    </div>
  )
}
