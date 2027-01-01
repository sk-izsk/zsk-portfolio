export type ThemeMode = 'light' | 'dark'

export const themeModes: readonly ThemeMode[] = ['light', 'dark']

export interface KindPalette {
  bg: string
  text: string
  border: string
}

export interface ThemeTokens {
  isDark: boolean
  color: {
    ground: string
    surface: string
    recessed: string
    ink: string
    inkSecondary: string
    inkMuted: string
    border: string
    borderStrong: string
    grid: string
    accent: string
    accentHover: string
    onAccent: string
    accentSoft: string
    accentSoftInk: string
    signal: string
    onSignal: string
    signalSoft: string
    signalSoftInk: string
    blueprint: string
    onBlueprint: string
    invertedBg: string
    invertedInk: string
    invertedMuted: string
    rig: string
    onRig: string
    rigMuted: string
    rigBorder: string
    shadowSm: string
    shadowMd: string
    shadowLg: string
    scrim: string
    topbarBg: string
  }
  kind: {
    0: KindPalette
    1: KindPalette
    2: KindPalette
    3: KindPalette
    4: KindPalette
    5: KindPalette
  }
}

export const themes: Record<ThemeMode, ThemeTokens> = {
  light: {
    isDark: false,
    color: {
      ground: '#F4F2EC',
      surface: '#FAF9F5',
      recessed: '#EAE6DC',
      ink: '#14171A',
      inkSecondary: '#424852',
      inkMuted: '#525862',
      border: '#D2CCC0',
      borderStrong: '#14171A',
      grid: 'rgba(20, 23, 26, 0.045)',
      accent: '#B53414',
      accentHover: '#94280D',
      onAccent: '#FFFFFF',
      accentSoft: '#FBEAE5',
      accentSoftInk: '#8F260C',
      signal: '#116940',
      onSignal: '#FFFFFF',
      signalSoft: '#E4F3EB',
      signalSoftInk: '#0D5231',
      blueprint: '#1A48B8',
      onBlueprint: '#FFFFFF',
      invertedBg: '#14171A',
      invertedInk: '#F4F2EC',
      invertedMuted: '#AEB4BE',
      rig: '#16191D',
      onRig: '#F0EEE8',
      rigMuted: '#A4ABB6',
      rigBorder: '#2C313A',
      shadowSm: '0 1px 2px rgba(20, 23, 26, 0.06)',
      shadowMd: '0 8px 24px rgba(20, 23, 26, 0.08)',
      shadowLg: '0 20px 48px rgba(20, 23, 26, 0.14)',
      scrim: 'rgba(20, 23, 26, 0.45)',
      topbarBg: 'rgba(244, 242, 236, 0.88)',
    },
    kind: {
      0: { bg: '#E6EEFC', text: '#173E9E', border: '#B9CEF5' },
      1: { bg: '#E2F3F1', text: '#0E5A55', border: '#AED9D4' },
      2: { bg: '#F8EFE0', text: '#7A4306', border: '#E3C99E' },
      3: { bg: '#F1E9FA', text: '#5B2391', border: '#D3BDF0' },
      4: { bg: '#EAECEF', text: '#2F3A47', border: '#C5CBD3' },
      5: { bg: '#FCECE7', text: '#96290E', border: '#F0C1B4' },
    },
  },
  dark: {
    isDark: true,
    color: {
      ground: '#111316',
      surface: '#181B20',
      recessed: '#0B0D10',
      ink: '#F2EFE9',
      inkSecondary: '#C2C7D0',
      inkMuted: '#949BA6',
      border: '#2B3038',
      borderStrong: '#525B69',
      grid: 'rgba(242, 239, 233, 0.035)',
      accent: '#F26D44',
      accentHover: '#FF835C',
      onAccent: '#111316',
      accentSoft: '#2E1A15',
      accentSoftInk: '#FF9878',
      signal: '#34C77B',
      onSignal: '#0D1510',
      signalSoft: '#12291E',
      signalSoftInk: '#63E29F',
      blueprint: '#6FA3FF',
      onBlueprint: '#0E1624',
      invertedBg: '#F2EFE9',
      invertedInk: '#111316',
      invertedMuted: '#4B525C',
      rig: '#0B0D10',
      onRig: '#F2EFE9',
      rigMuted: '#9CA3AF',
      rigBorder: '#232830',
      shadowSm: '0 1px 2px rgba(0, 0, 0, 0.35)',
      shadowMd: '0 8px 24px rgba(0, 0, 0, 0.45)',
      shadowLg: '0 20px 48px rgba(0, 0, 0, 0.6)',
      scrim: 'rgba(0, 0, 0, 0.68)',
      topbarBg: 'rgba(17, 19, 22, 0.88)',
    },
    kind: {
      0: { bg: '#18243D', text: '#93BCFF', border: '#2A4170' },
      1: { bg: '#132B2B', text: '#7AE0D7', border: '#224E4E' },
      2: { bg: '#2D2212', text: '#F5C176', border: '#543E1D' },
      3: { bg: '#261A38', text: '#D4B0FF', border: '#462E69' },
      4: { bg: '#22262E', text: '#CBD2DC', border: '#3B424F' },
      5: { bg: '#301A15', text: '#FF9B7D', border: '#5B2E24' },
    },
  },
}

export const isThemeMode = (value: string | null): value is ThemeMode =>
  value === 'light' || value === 'dark'

export const applyTheme = (mode: ThemeMode) => {
  const { color } = themes[mode]

  document.documentElement.dataset.theme = mode
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color.ground)
}
