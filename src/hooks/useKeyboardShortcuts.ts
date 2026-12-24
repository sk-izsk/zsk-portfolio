import { useEffect } from 'react'
import { usePersonalInfo } from '@hooks/usePortfolioData'
import { useSoundStore } from '@stores/soundStore'
import { useThemeStore } from '@stores/themeStore'

export const useKeyboardShortcuts = () => {
  const resumeLink = usePersonalInfo()?.resume_link

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable) {
        return
      }

      const key = event.key.toLowerCase()

      if (key === 'm' && !event.ctrlKey && !event.metaKey) {
        useSoundStore.getState().toggleSound()
      }

      if (key === 't' && !event.ctrlKey && !event.metaKey) {
        const { look, colours, setColour } = useThemeStore.getState()
        setColour(colours[look === 'paper' ? 'fabric' : 'paper'])
      }

      if (key === 'd' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        if (resumeLink) {
          window.open(resumeLink, '_blank', 'noopener,noreferrer')
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [resumeLink])
}
