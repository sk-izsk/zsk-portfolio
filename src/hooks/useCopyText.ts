import { useEffect, useState } from 'react'

const SHOWN_MS = 2000

export const useCopyText = () => {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (status === 'idle') {
      return
    }

    const timer = window.setTimeout(() => setStatus('idle'), SHOWN_MS)

    return () => window.clearTimeout(timer)
  }, [status])

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return { status, copy }
}
