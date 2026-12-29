import { selectTheme, useThemeStore } from '@stores/themeStore'
import { loadPrints, type SheetPrint } from '@utils/clothArt'
import type { Clothesline } from '@utils/clothesline'
import type { GeniePoint } from '@utils/genie'
import { canAnimate } from '@utils/media'
import { type RefObject, useEffect, useEffectEvent, useRef, useState } from 'react'

interface LineHint {
  action: 'drag' | 'open'
  x: number
  y: number
}

export const useClothesline = (
  canvasRef: RefObject<HTMLCanvasElement | null>,
  sheets: SheetPrint[],
  onOpen: (index: number, point: GeniePoint) => void,
) => {
  const theme = useThemeStore(selectTheme)
  const lineRef = useRef<Clothesline>(null)
  const [isReady, setIsReady] = useState(false)
  const [hasFailed, setHasFailed] = useState(false)
  const [selected, setSelected] = useState(0)
  const [hint, setHint] = useState<LineHint | null>(null)
  const openSheet = useEffectEvent(onOpen)
  const sheetCount = sheets.length
  const { look } = theme

  // Three.js is large, so only this page loads it, and only after the rest of the page shows.
  useEffect(() => {
    let isCurrent = true

    import('@utils/clothesline')
      .then(({ createClothesline }) => {
        if (!isCurrent || !canvasRef.current) {
          return
        }

        lineRef.current = createClothesline({
          canvas: canvasRef.current,
          look,
          sheetCount,
          isCalm: !canAnimate(),
          onSelect: setSelected,
          onOpen: (index, point) => openSheet(index, point),
          onHint: setHint,
        })
        setIsReady(true)
      })
      // No WebGL, or no connection. The buttons under the line work without it.
      .catch(() => isCurrent && setHasFailed(true))

    return () => {
      isCurrent = false
      lineRef.current?.destroy()
      lineRef.current = null
      setIsReady(false)
    }
  }, [canvasRef, sheetCount, look])

  const sheetsKey = JSON.stringify(sheets)

  useEffect(() => {
    if (!isReady) {
      return
    }

    let isCurrent = true

    void loadPrints(JSON.parse(sheetsKey) as SheetPrint[], theme).then((printed) => {
      if (isCurrent) {
        lineRef.current?.paint({ theme, sheets: printed })
      }
    })

    return () => {
      isCurrent = false
    }
  }, [isReady, theme, sheetsKey])

  const select = (index: number) => {
    if (lineRef.current) {
      lineRef.current.select(index)
    } else {
      setSelected(index)
    }
  }

  return { hasFailed, selected, hint, select }
}
