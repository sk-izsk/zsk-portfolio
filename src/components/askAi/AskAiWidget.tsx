import { AskAiContent } from '@components/askAi/AskAiContent'
import { AskAiTrigger } from '@components/askAi/AskAiTrigger'
import * as styles from '@components/askAi/askAiWidget.css'
import { useAskAiButtonMotion } from '@hooks/askAi/useAskAiButtonMotion'
import { useAskAiPanelFocus } from '@hooks/askAi/useAskAiPanelFocus'
import { useAskAiPhoneModal } from '@hooks/askAi/useAskAiPhoneModal'
import { useTranslation } from '@localization/localize'
import { useAskAiWidgetStore } from '@stores/askAiWidgetStore'
import { trackGaEvent, trackMixpanelEvent } from '@utils/analytics'
import React, { useEffect, useRef } from 'react'

export const AskAiWidget: React.FC = () => {
  const { t } = useTranslation()
  const isOpen = useAskAiWidgetStore((state) => state.isOpen)
  const toggle = useAskAiWidgetStore((state) => state.toggle)
  const close = useAskAiWidgetStore((state) => state.close)
  const panelRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const { isCloseShape, playPop } = useAskAiButtonMotion(panelRef, triggerRef, isOpen)

  useAskAiPanelFocus(panelRef, triggerRef, isOpen, isCloseShape, close)
  useAskAiPhoneModal(panelRef, isOpen)

  useEffect(() => {
    const panel = panelRef.current
    if (!panel) {
      return
    }
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) {
        return
      }
      // Keep the story's window wheel handler out of the chat, including at scroll edges.
      event.stopPropagation()
      let element = event.target instanceof Element ? event.target : null
      while (element && element !== panel) {
        const { overflowY } = getComputedStyle(element)
        const canScroll =
          /auto|scroll/.test(overflowY) && element.scrollHeight > element.clientHeight
        const hasRoom =
          event.deltaY < 0
            ? element.scrollTop > 0
            : element.scrollTop + element.clientHeight < element.scrollHeight - 1
        if (canScroll && hasRoom) {
          return
        }
        element = element.parentElement
      }
      event.preventDefault()
    }
    panel.addEventListener('wheel', onWheel, { passive: false })
    return () => panel.removeEventListener('wheel', onWheel)
  }, [])

  const handleTriggerClick = () => {
    if (!isOpen) {
      trackGaEvent('AskAi', 'chat_open_click', 'Open chat')
      trackMixpanelEvent('chat_open_click', 'AskAi', 'Open chat')
      playPop()
    }

    toggle()
  }

  return (
    <>
      {/* Stays mounted while closed, which keeps the chat history until the page is reloaded. */}
      <section
        ref={panelRef}
        className={styles.panel}
        data-open={isOpen || undefined}
        data-content-protected
        aria-label={t('askAi.title')}
        tabIndex={-1}
        inert={!isOpen}
      >
        <AskAiContent onClose={close} />
      </section>
      <AskAiTrigger
        triggerRef={triggerRef}
        isCloseShape={isCloseShape}
        onClick={handleTriggerClick}
      />
    </>
  )
}
