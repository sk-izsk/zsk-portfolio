import type { ChatMessage } from '@app-types/askAi'
import { isHTTPError, isNetworkError, isTimeoutError } from 'ky'

export const ASK_AI_BUTTON_ID = 'ask-ai-button'
export const ASK_AI_PANEL_ID = 'ask-ai-panel'

interface AskAiErrorDetail {
  message?: string
  remaining?: number
  reset_in_seconds?: number
}

const SOURCE_PATHS: Record<string, string> = {
  identity: '/',
  summary: '/about',
  contact: '/contact',
  skills: '/about',
  education: '/about',
  experience: '/about',
  services: '/about',
  projects: '/projects',
  blog: '/blog',
}

export const getAskAiSourcePath = (source: string) => {
  const trimmed = source.trim()

  if (trimmed.startsWith('/')) {
    return trimmed
  }

  return SOURCE_PATHS[trimmed.toLowerCase()] ?? '/about'
}

export const isExternalAskAiSource = (source: string) => /^https?:\/\//.test(source.trim())

export const toAskAiMessageId = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`

export const formatResetTime = (seconds: number) => {
  const totalMinutes = Math.max(1, Math.ceil(seconds / 60))
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (!hours) {
    return `${totalMinutes}m`
  }

  return minutes ? `${hours}h ${minutes}m` : `${hours}h`
}

export const formatAskAiProvider = (provider?: string, cached = false) => {
  if (cached || provider === 'cache') {
    return 'cached'
  }

  if (provider === 'google') {
    const model = import.meta.env.VITE_ASK_AI_GOOGLE_MODEL || 'gemini-3.6-flash'
    return import.meta.env.DEV ? `powered by Gemini (${model})` : 'powered by Gemini'
  }

  if (provider === 'groq') {
    const model = import.meta.env.VITE_ASK_AI_GROQ_MODEL || 'openai/gpt-oss-120b'
    return import.meta.env.DEV ? `powered by Groq (${model})` : 'powered by Groq'
  }

  return null
}

export const getAskAiSuggestions = (
  prompts: string[],
  messages: ChatMessage[],
  isSending: boolean,
) => {
  const lastMessageIsAssistant = messages[messages.length - 1]?.role === 'assistant'

  if (!lastMessageIsAssistant || isSending) {
    return []
  }

  return prompts.slice(0, 4)
}

// ky 2 reads an error's body into `error.data` (the response body itself can no longer be read), and
// reports a failed connection as NetworkError rather than TypeError.
export const readAskAiError = (
  error: unknown,
  fallback: string,
  rateLimited: string,
  offline: string,
) => {
  if (isNetworkError(error) || isTimeoutError(error)) {
    return { message: offline }
  }

  if (isHTTPError(error) && error.response.status === 429) {
    const detail = (error.data as { detail?: AskAiErrorDetail } | undefined)?.detail

    return {
      message: rateLimited,
      remaining: detail?.remaining,
      resetInSeconds: detail?.reset_in_seconds,
    }
  }

  return { message: fallback }
}
