import { fitCanvas } from '@utils/canvas'
import { dayLevels, lastDay } from '@utils/homeDays'
import { MARK_SIZE } from '@utils/homeShapes'
import { isPhone } from '@utils/media'
import { createDotPen } from '@utils/opening/dotPen'
import { getHeadlineName, traceOpeningName } from '@utils/opening/paperName'
import {
  drawDays,
  drawName,
  drawNight,
  drawPage,
  drawRing,
  drawWave,
  type PaperStage,
} from '@utils/opening/paperScenes'
import { getOpeningColours } from '@utils/opening/paperShapes'
import { getOpeningMoment } from '@utils/opening/paperTimeline'
import { playOpening } from '@utils/opening/player'
import type { Theme } from '@utils/theme'

interface PlayPaperOpeningOptions {
  canvas: HTMLCanvasElement
  count: HTMLElement
  title: HTMLElement | null
  name: string
  homeCanvas: HTMLCanvasElement
  theme: Theme
  formatNumber: (value: number) => string
  getRestingMarks: () => Float32Array | null
  onFinished: () => void
}

/** Plays the galaxy of days over Home, and ends exactly on the resting Paper portrait. */
export const playPaperOpening = ({
  canvas,
  count,
  title,
  name,
  homeCanvas,
  theme,
  formatNumber,
  getRestingMarks,
  onFinished,
}: PlayPaperOpeningOptions) => {
  let stage: PaperStage | null = null

  const measure = (context: CanvasRenderingContext2D) => {
    const { width, height } = fitCanvas(canvas, context)
    const isSmall = isPhone()
    const marks = getRestingMarks()
    const headline = getHeadlineName(title, name)
    const trace =
      headline &&
      traceOpeningName({
        name,
        style: headline.style,
        width,
        height,
        isPhone: isSmall,
        count: dayLevels.length,
      })

    if (!width || !height || !marks || !headline || !trace) {
      throw new Error('The page is not ready for the opening')
    }

    const homeBox = homeCanvas.getBoundingClientRect()
    const colours = getOpeningColours(theme)
    const [ink, light, hot, extra] = colours.printed

    stage = {
      context,
      pen: createDotPen(context, width, height, canvas.width / width),
      colours,
      order: [light, extra, ink, hot],
      width,
      height,
      isSmall,
      name,
      style: headline.style,
      bigName: trace.big,
      headline: { x: headline.x, y: headline.y, size: headline.style.size },
      word: trace.word,
      portrait: dayLevels.map((_, day) => {
        const at = day * MARK_SIZE

        return {
          x: marks[at] + homeBox.left,
          y: marks[at + 1] + homeBox.top,
          r: marks[at + 3],
          ink: marks[at + 4],
        }
      }),
    }
  }

  return playOpening({
    canvas,
    sizeSource: canvas,
    measure,
    draw: ({ elapsed }) => {
      if (!stage) {
        throw new Error('The opening is not measured')
      }

      const moment = getOpeningMoment(elapsed)

      count.textContent =
        moment.t < 1.4 ? formatNumber(Math.round(moment.load * (lastDay + 1))) : ''
      drawPage(stage, moment)
      drawRing(stage, moment)
      drawNight(stage, moment)
      drawWave(stage, moment)
      drawDays(stage, moment)
      drawName(stage, moment)

      return moment.isDone
    },
    onCleanup: () => {
      count.textContent = ''
    },
    onFinished,
  })
}
