import { clamp, createFrameLoop, fitCanvas } from '@utils/canvas'
import { getGutter } from '@utils/gutter'
import { trackPointer, type TitleOptions, type TitlePainter } from '@utils/pageTitle'
import { displayFont, type Theme } from '@utils/theme'

const PULL_MS = 1100
const FRAME_MS = 1000 / 60
const PEG = '#d99a4e'
const SHADOW = 'rgba(6, 20, 45, 0.2)'
const ROPE = '#ffffff'

interface LetterCloth {
  letter: string
  x: number
  width: number
  height: number
  size: number
  cloth: string
  print: string
  // How far it leans, and how fast that changes.
  lean: number
  swing: number
}

const cutLetters = (
  context: CanvasRenderingContext2D,
  text: string,
  cloths: Theme['cloths'],
  { width, height, inset }: { width: number; height: number; inset: number },
): LetterCloth[] => {
  const letters = Array.from(text)
  const size = height * 0.66 * 0.74
  const gap = size * 0.09

  context.font = displayFont.fabric(size)
  const widths = letters.map((letter) =>
    letter === ' ' ? size * 0.35 : context.measureText(letter).width + size * 0.26,
  )
  const total = widths.reduce((sum, letterWidth) => sum + letterWidth + gap, 0)
  const scale = Math.min(1, (width - inset * 2) / total)
  let x = inset
  let colour = 0

  return letters.map((letter, index) => {
    const { cloth, print } = cloths[colour % cloths.length]
    const piece = {
      letter,
      x,
      width: widths[index] * scale,
      height: height * 0.66 * Math.max(scale, 0.62),
      size: size * scale,
      cloth,
      print,
      lean: 0,
      swing: 0,
    }

    colour += letter === ' ' ? 0 : 1
    x += (widths[index] + gap) * scale

    return piece
  })
}

/** Hangs page titles on a rope, one cloth per letter. A new title is pulled in from the right. */
export const createClothTitle = (
  { canvas, isCalm }: TitleOptions,
  getTheme: () => Theme,
): TitlePainter | null => {
  const context = canvas.getContext('2d')

  if (!context) {
    return null
  }

  let word = ''
  let width = 0
  let height = 0
  let cloths: LetterCloth[] = []
  let leaving: LetterCloth[] = []
  let startedAt = 0
  let lastNow = 0
  let lastPointerX = 0

  const getRopeY = (x: number) => height * 0.12 + Math.sin((x / width) * Math.PI) * height * 0.045

  const drawRope = () => {
    context.lineWidth = 4
    context.strokeStyle = ROPE
    context.beginPath()
    for (let x = 0; x <= width; x += 20) {
      context.lineTo(x, getRopeY(x))
    }
    context.stroke()
  }

  const swing = (piece: LetterCloth, middle: number, steps: number) => {
    const near = pointer.isOver
      ? Math.exp(-((pointer.x - middle) ** 2) / (piece.width * piece.width * 1.4))
      : 0
    const brush = near * clamp(pointer.x - lastPointerX, -14, 14) * 0.0022

    piece.swing = (piece.swing + brush - piece.lean * 0.018 * steps) * 0.95 ** steps
    piece.lean += piece.swing * steps
  }

  const drawCloth = (
    piece: LetterCloth,
    index: number,
    now: number,
    shift: number,
    pull: number,
  ) => {
    const middle = piece.x + shift + piece.width / 2
    const half = piece.width / 2
    const y = getRopeY(middle) + 2
    const breeze = isCalm ? 0 : Math.sin(now * 0.0013 + index * 0.8) * 0.028
    const hem = isCalm ? 3 : Math.sin(now * 0.0017 + index) * 5

    const shape = () => {
      context.beginPath()
      context.moveTo(-half, 0)
      context.quadraticCurveTo(0, 6, half, 0)
      context.lineTo(half, piece.height)
      context.bezierCurveTo(
        half * 0.4,
        piece.height + hem,
        -half * 0.4,
        piece.height - hem,
        -half,
        piece.height,
      )
      context.closePath()
      context.fill()
    }

    context.save()
    context.translate(middle, y)
    context.transform(1, 0, piece.lean + breeze + pull * 0.22, 1, 0, 0)
    context.fillStyle = SHADOW
    context.translate(9, 12)
    shape()
    context.translate(-9, -12)
    context.fillStyle = piece.cloth
    shape()
    context.fillStyle = piece.print
    context.font = displayFont.fabric(piece.size)
    context.textAlign = 'center'
    context.fillText(piece.letter, 0, piece.height * 0.52 + piece.size * 0.36)
    context.restore()

    context.fillStyle = PEG
    for (const side of [-0.32, 0.32]) {
      context.fillRect(middle + piece.width * side - 4, y - 9, 8, 24)
    }
  }

  const draw = (now: number) => {
    startedAt ||= now

    const progress = isCalm ? 1 : clamp((now - startedAt) / PULL_MS)
    const pulled = 1 - (1 - progress) ** 3
    const steps = clamp((now - lastNow) / FRAME_MS, 0, 3)
    const distance = width * 1.1

    lastNow = now
    context.clearRect(0, 0, width, height)
    drawRope()

    const drawAll = (pieces: LetterCloth[], shift: number) =>
      pieces.forEach((piece, index) => {
        const middle = piece.x + shift + piece.width / 2

        if (piece.letter !== ' ' && middle > -piece.width && middle < width + piece.width) {
          swing(piece, middle, steps)
          drawCloth(piece, index, now, shift, 1 - pulled)
        }
      })

    if (progress < 1) {
      drawAll(leaving, -pulled * distance)
    }
    drawAll(cloths, (1 - pulled) * distance)
    lastPointerX = pointer.x

    // The breeze never stops, but it only blows while the title is on screen.
    return !isCalm || progress < 1
  }

  const loop = createFrameLoop(canvas, draw)
  const { pointer, stop } = trackPointer(canvas, loop.wake)

  const hang = (text: string, isNewWord: boolean) => {
    word = text

    if (!canvas.clientWidth) {
      return
    }

    ;({ width, height } = fitCanvas(canvas, context))
    leaving = isNewWord ? cloths : []
    cloths = cutLetters(context, text, getTheme().cloths, { width, height, inset: getGutter() })
    startedAt = isNewWord ? 0 : -PULL_MS
    loop.wake()
  }

  return {
    spell: (text) => hang(text, true),
    refresh: () => {
      if (canvas.clientWidth !== width) {
        hang(word, false)
      }
    },
    destroy: () => {
      stop()
      loop.stop()
    },
  }
}
