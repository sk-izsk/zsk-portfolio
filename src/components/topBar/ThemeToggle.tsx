import { useTranslation } from '@localization/localize'
import { useThemeStore } from '@stores/themeStore'
import { Moon, Sun } from 'lucide-react'
import React from 'react'

interface ThemeToggleProps {
  className: string
  showLabel?: boolean
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className, showLabel = false }) => {
  const { t } = useTranslation()
  const mode = useThemeStore((state) => state.mode)
  const toggleMode = useThemeStore((state) => state.toggleMode)
  const isDark = mode === 'dark'
  const label = isDark ? t('topBar.themeSwitch.toLight') : t('topBar.themeSwitch.toDark')
  const modeName = isDark ? t('topBar.themeMode.light') : t('topBar.themeMode.dark')

  return (
    <button
      className={className}
      type="button"
      aria-label={label}
      aria-pressed={isDark}
      onClick={toggleMode}
    >
      {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
      {showLabel ? <span>{modeName}</span> : null}
    </button>
  )
}
