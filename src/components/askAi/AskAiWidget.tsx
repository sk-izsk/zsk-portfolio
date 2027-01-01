import { AskAiContent } from '@components/askAi/AskAiContent'
import * as styles from '@components/askAi/askAiWidget.css'
import { useAskAiPanelFocus } from '@hooks/askAi/useAskAiPanelFocus'
import { useAskAiPhoneModal } from '@hooks/askAi/useAskAiPhoneModal'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { ASK_AI_PANEL_ID } from '@utils/askAi'
import React, { useRef } from 'react'

export const AskAiWidget: React.FC = () => {
  const { t } = useTranslation()
  const isOpen = useAskAiWidgetStore((state) => state.isOpen)
  const close = useAskAiWidgetStore((state) => state.close)
  const panelRef = useRef<HTMLElement>(null)

  useAskAiPanelFocus(panelRef, isOpen, close)
  useAskAiPhoneModal(panelRef, isOpen)

  return (
    // Stays mounted while closed, which keeps the chat history until the page is reloaded.
    <section
      ref={panelRef}
      id={ASK_AI_PANEL_ID}
      className={styles.panel}
      data-open={isOpen || undefined}
      aria-label={t('askAi.title')}
      tabIndex={-1}
      inert={!isOpen}
    >
      <AskAiContent onClose={close} />
    </section>
  )
}
