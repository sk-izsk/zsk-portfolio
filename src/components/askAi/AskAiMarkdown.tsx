import * as styles from '@components/askAi/askAi.css'
import Markdown from 'markdown-to-jsx'
import React from 'react'

interface AskAiMarkdownProps {
  children: string
  streaming?: boolean
}

export const AskAiMarkdown: React.FC<AskAiMarkdownProps> = ({ children, streaming = false }) => (
  <div className={styles.markdownContent}>
    <Markdown
      options={{
        disableParsingRawHTML: true,
        optimizeForStreaming: streaming,
        overrides: {
          a: {
            props: {
              target: '_blank',
              rel: 'noreferrer',
            },
          },
        },
      }}
    >
      {children}
    </Markdown>
  </div>
)
