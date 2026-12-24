import { selectTheme, useThemeStore } from '@stores/themeStore'
import { canAnimate } from '@utils/media'
import type { TitlePainter } from '@utils/pageTitle'
import { createClothTitle } from '@utils/pageTitleCloths'
import { createDotTitle } from '@utils/pageTitleDots'
import { loadDisplayFont } from '@utils/theme'
import { useEffect, useRef, type RefObject } from 'react'

export const usePageTitleCanvas = (
  canvasRef: RefObject<HTMLCanvasElement | null>,
  text: string,
) => {
  const theme = useThemeStore(selectTheme)
  const { look } = theme
  const painterRef = useRef<TitlePainter>(null)

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) {
      return
    }

    const options = { canvas, isCalm: !canAnimate() }
    const createTitle = look === 'fabric' ? createClothTitle : createDotTitle
    const painter = createTitle(options, () => selectTheme(useThemeStore.getState()))
    const observer = new ResizeObserver(() => painter?.refresh())

    painterRef.current = painter
    observer.observe(canvas)

    return () => {
      painterRef.current = null
      observer.disconnect()
      painter?.destroy()
    }
  }, [canvasRef, look])

  // Another colour spells the title again, in new dots or on new cloths.
  useEffect(() => {
    let isCurrent = true

    void loadDisplayFont(look).then(() => {
      if (isCurrent) {
        painterRef.current?.spell(text)
      }
    })

    return () => {
      isCurrent = false
    }
  }, [theme, look, text])
}
