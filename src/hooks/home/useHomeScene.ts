import { useTranslation } from '@localization/localize'
import { selectTheme, useThemeStore } from '@stores/themeStore'
import { createHomeScene, HOME_STEPS } from '@utils/homeScene'
import type { HomeLabel } from '@utils/homeShapes'
import { canAnimate } from '@utils/media'
import { loadDisplayFont } from '@utils/theme'
import { useEffect, useRef, useState } from 'react'

interface PointedDay {
  day: number
  x: number
  y: number
}

export const useHomeScene = () => {
  const { t } = useTranslation()
  const theme = useThemeStore(selectTheme)
  const { look } = theme
  const trackRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<ReturnType<typeof createHomeScene>>(null)
  const [step, setStep] = useState<number | null>(0)
  const [labels, setLabels] = useState<HomeLabel[]>([])
  const [pointedDay, setPointedDay] = useState<PointedDay | null>(null)

  useEffect(() => {
    let isCurrent = true

    // The last word is traced from the font, so the font has to be there first.
    void loadDisplayFont(look).then(() => {
      if (!isCurrent || !canvasRef.current || !trackRef.current) {
        return
      }

      sceneRef.current = createHomeScene({
        canvas: canvasRef.current,
        track: trackRef.current,
        theme: selectTheme(useThemeStore.getState()),
        isCalm: !canAnimate(),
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
    })

    return () => {
      isCurrent = false
      sceneRef.current?.destroy()
      sceneRef.current = null
    }
  }, [look, t])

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

  return { trackRef, canvasRef, look, step, labels, pointedDay, goToStep }
}
