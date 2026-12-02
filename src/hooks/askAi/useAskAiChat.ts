import type { ChatMessage } from '@app-types/askAi'
import { queryKeys, type AskAiUsage } from '@services/api'
import { askAiStreamApi } from '@services/askAiStream'
import { useQueryClient } from '@tanstack/react-query'
import { formatResetTime, readAskAiError, toAskAiMessageId } from '@utils/askAi'
import { useEffect, useRef, useState } from 'react'

interface AskAiChatCopy {
  error: string
  offline: string
  rateLimited: string
  connecting: string
  stopped: string
  timeout: string
  complete: string
  resetLabel: (time: string) => string
}

export const useAskAiChat = (copy: AskAiChatCopy) => {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [activeMessage, setActiveMessage] = useState<ChatMessage | null>(null)
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState('')
  const [retryPrompt, setRetryPrompt] = useState<string | null>(null)
  const requestRef = useRef<AbortController | null>(null)
  const queryClient = useQueryClient()

  useEffect(
    () => () => {
      requestRef.current?.abort()
      requestRef.current = null
    },
    [],
  )

  const saveUsage = (remaining: number, resetInSeconds: number, enabled?: boolean) =>
    queryClient.setQueryData<AskAiUsage>(queryKeys.askAiUsage(), (previous) => ({
      remaining,
      reset_in_seconds: resetInSeconds,
      rate_limit_enabled: enabled ?? previous?.rate_limit_enabled,
      allowed: (enabled ?? previous?.rate_limit_enabled) === false || remaining > 0,
    }))

  const send = async (rawMessage: string, retry = false) => {
    const text = rawMessage.trim()
    // A ref closes the double-submit gap before React commits the loading state.
    if (!text || requestRef.current) {
      return
    }
    const controller = new AbortController()
    requestRef.current = controller
    const current = () => requestRef.current === controller
    const id = toAskAiMessageId()
    let buffer = ''
    let flushed = ''
    let finished = false
    let sawText = false
    const partial = (): ChatMessage => ({
      id,
      role: 'assistant',
      text: buffer,
      sources: [],
      cached: false,
      incomplete: true,
    })
    const flush = () => {
      if (current() && buffer && buffer !== flushed) {
        flushed = buffer
        setActiveMessage(partial())
      }
    }
    setMessage('')
    setStatus(copy.connecting)
    setRetryPrompt(null)
    setIsSending(true)
    setActiveMessage(null)
    if (!retry) {
      setMessages((items) => [...items, { id: toAskAiMessageId(), role: 'user', text }])
    }
    const timer = setInterval(flush, 50)
    try {
      for await (const event of askAiStreamApi(text, controller.signal)) {
        if (!current()) {
          return
        }
        if (event.type === 'delta') {
          buffer += event.text
          if (!sawText) {
            sawText = true
            setStatus('')
          }
        } else if (event.type === 'complete') {
          finished = true
          saveUsage(event.remaining, event.reset_in_seconds, event.rate_limit_enabled)
          setMessages((items) => [
            ...items,
            {
              id,
              role: 'assistant',
              text: event.answer,
              sources: event.sources,
              cached: event.cached,
              provider: event.provider,
            },
          ])
          setStatus(copy.complete)
        } else if (event.type === 'error') {
          saveUsage(event.remaining, event.reset_in_seconds, event.rate_limit_enabled)
          throw new Error(event.code)
        }
      }
      if (!finished) {
        throw new Error('Stream ended without completion')
      }
    } catch (error) {
      if (!current()) {
        return
      }
      if (buffer) {
        setMessages((items) => [...items, partial()])
      }
      setRetryPrompt(text)
      if (controller.signal.aborted) {
        setStatus(copy.stopped)
      } else if (error instanceof DOMException && error.name === 'TimeoutError') {
        setStatus(copy.timeout)
      } else {
        const detail = readAskAiError(error, copy.error, copy.rateLimited, copy.offline)
        if (typeof detail.remaining === 'number') {
          saveUsage(detail.remaining, detail.resetInSeconds ?? 0)
        }
        setStatus(
          detail.resetInSeconds
            ? `${detail.message} ${copy.resetLabel(formatResetTime(detail.resetInSeconds))}.`
            : detail.message,
        )
      }
      // Disconnects can prevent delivery of the server's settled usage event.
      void queryClient.invalidateQueries({ queryKey: queryKeys.askAiUsage() })
    } finally {
      clearInterval(timer)
      if (current()) {
        setActiveMessage(null)
        setIsSending(false)
        requestRef.current = null
      }
    }
  }

  return {
    message,
    messages,
    activeMessage,
    isSending,
    status,
    retryPrompt,
    setMessage,
    submitMessage: (text: string) => send(text),
    retry: () => (retryPrompt ? send(retryPrompt, true) : Promise.resolve()),
    cancel: () => requestRef.current?.abort(),
  }
}
