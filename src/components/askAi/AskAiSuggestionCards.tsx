import type { AskAiSubmitHandler } from '@app-types/askAi'
import * as styles from '@components/askAi/askAi.css'
import React from 'react'

interface AskAiSuggestionCardsProps {
  label: string
  prompts: string[]
  disabled: boolean
  onSubmit: AskAiSubmitHandler
}

export const AskAiSuggestionCards: React.FC<AskAiSuggestionCardsProps> = ({
  label,
  prompts,
  disabled,
  onSubmit,
}) => (
  <div className={styles.prompts} role="group" aria-label={label}>
    {prompts.map((prompt) => (
      <button
        key={prompt}
        className={styles.prompt}
        type="button"
        disabled={disabled}
        onClick={() => void onSubmit(prompt)}
      >
        {prompt}
      </button>
    ))}
  </div>
)
