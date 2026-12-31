import { useTranslation } from '@localization/localize'
import { selectTheme, useThemeStore } from '@stores/themeStore'
import { createHomeScene, HOME_STEPS } from '@utils/homeScene'
import type { HomeLabel } from '@utils/homeShapes'
import { canAnimate } from '@utils/media'
import { clearOpeningState, getOpeningState, shouldPlayOpening } from '@utils/opening/gate'
import { playFabricOpening } from '@utils/opening/fabricOpening'
import { playPaperOpening } from '@utils/opening/paperOpening'
import { loadDisplayFont } from '@utils/theme'
import { useEffect, useRef, useState } from 'react'

interface PointedDay {
  day: number
  x: number
  y: number
}

export const useHomeScene = () => {
  const { t, i18n } = useTranslation()
  const language = i18n.resolvedLanguage === 'fr' ? 'fr' : 'en'
  const theme = useThemeStore(selectTheme)
  const { look } = theme
  const trackRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const openingRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const sceneRef = useRef<ReturnType<typeof createHomeScene>>(null)
  const [step, setStep] = useState<number | null>(0)
  const [labels, setLabels] = useState<HomeLabel[]>([])
  const [pointedDay, setPointedDay] = useState<PointedDay | null>(null)

  useEffect(() => {
    let isCurrent = true
    let opening: ReturnType<typeof playPaperOpening> | null = null

    // The last word is traced from the font, so the font has to be there first.
    void loadDisplayFont(look).then(() => {
      if (!isCurrent || !canvasRef.current || !trackRef.current) {
        return
      }

      const theme = selectTheme(useThemeStore.getState())

      // On built pages React can first run with the default look, before the stored one arrives.
      if (theme.look !== look) {
        return
      }

      const playsOpening = shouldPlayOpening({
        state: getOpeningState(),
        canAnimate: canAnimate(),
        scrollTop: window.scrollY,
      })
      const scene = createHomeScene({
        canvas: canvasRef.current,
        track: trackRef.current,
        theme,
        isCalm: !canAnimate(),
        isCovered: playsOpening,
        lastWord: t('home.lastWord'),
        jobNames: {
          fusion: 'Fusion BPO',
          guiker: 'Guiker',
          swiftConnect: 'SwiftConnect',
          ownBuilds: t('home.ownBuilds'),
        },
        onStep: setStep,
        onLabels: setLabels,
        onPoint: setPointedDay,
      })

      sceneRef.current = scene

      if (!playsOpening) {
        return
      }

      const layer = openingRef.current
      const openingCanvas = layer?.querySelector('canvas') ?? null

      if (look === 'fabric') {
        if (!scene || !layer || !openingCanvas) {
          scene?.uncover()
          clearOpeningState()
          return
        }

        opening = playFabricOpening({
          layer,
          canvas: openingCanvas,
          homeCanvas: canvasRef.current,
          theme,
          getRestingMarks: () => scene.getRestingMarks(),
          getRestingGrid: () => scene.getRestingGrid(),
          uncover: () => scene.uncover(),
        })
        return
      }

      const count = layer?.querySelector('span') ?? null

      if (!scene || !layer || !titleRef.current || !openingCanvas || !count) {
        scene?.uncover()
        clearOpeningState()
        return
      }

      opening = playPaperOpening({
        canvas: openingCanvas,
        count,
        title: titleRef.current,
        name: t('home.name'),
        homeCanvas: canvasRef.current,
        theme,
        formatNumber: new Intl.NumberFormat(`${language}-CA`).format,
        getRestingMarks: () => scene.getRestingMarks(),
        onFinished: () => scene.uncover(),
      })
    })

    return () => {
      isCurrent = false
      opening?.destroy()
      opening = null
      sceneRef.current?.destroy()
      sceneRef.current = null
    }
  }, [look, t, language])

  useEffect(() => {
    sceneRef.current?.paint(theme)
  }, [theme])

  const goToStep = (target: number) => {
    const track = trackRef.current
    const stage = canvasRef.current?.parentElement

    if (!track || !stage) {
      return
    }

    const distance = track.offsetHeight - stage.offsetHeight

    window.scrollTo({
      top: (Math.min(HOME_STEPS - 1, target) / (HOME_STEPS - 1)) * distance,
      behavior: canAnimate() ? 'smooth' : 'auto',
    })
  }

  return {
    trackRef,
    canvasRef,
    openingRef,
    titleRef,
    look,
    step,
    labels,
    pointedDay,
    goToStep,
  }
}
