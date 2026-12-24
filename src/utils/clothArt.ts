import { loadDisplayFont, type Theme } from '@utils/theme'
import ky from 'ky'

// The part of a sheet above the name.
const ART_WIDTH = 1520
const ART_HEIGHT = 620

export interface SheetPrint {
  name: string
  // A file in public/images/prints, or "letters" for a pattern of its first letters.
  print: string
}

export interface PrintedSheet {
  name: string
  drawing?: HTMLImageElement
}

export const getClothColours = ({ cloths }: Theme, index: number) => cloths[index % cloths.length]

const loadDrawing = async (print: string, ink: string, cloth: string) => {
  if (print === 'letters') {
    return undefined
  }

  try {
    // A new colour needs it again, and only a new release can have changed it.
    const svg = await ky
      .get(`/images/prints/${print}.svg?v=${__APP_VERSION__}`, { cache: 'force-cache' })
      .text()
    const image = new Image()

    // The drawing says currentColor and var(--cloth) where it wants the colours of the sheet.
    image.src = `data:image/svg+xml,${encodeURIComponent(
      svg.replace('<svg', `<svg style="color:${ink};--cloth:${cloth}"`),
    )}`
    await image.decode()

    return image
  } catch {
    // The letters take its place.
    return undefined
  }
}

/** Everything a sheet needs before it can be printed: its drawing in the right colours, and the font. */
export const loadPrints = async (sheets: SheetPrint[], theme: Theme): Promise<PrintedSheet[]> => {
  const [printed] = await Promise.all([
    Promise.all(
      sheets.map(async ({ name, print }, index) => {
        const colours = getClothColours(theme, index)

        return { name, drawing: await loadDrawing(print, colours.print, colours.cloth) }
      }),
    ),
    loadDisplayFont(theme.look),
  ])

  return printed
}

// As large as fits, in the middle.
export const drawImage = (context: CanvasRenderingContext2D, image: HTMLImageElement) => {
  const scale = Math.min(ART_WIDTH / image.width, ART_HEIGHT / image.height)
  const width = image.width * scale
  const height = image.height * scale

  context.drawImage(image, (ART_WIDTH - width) / 2, (ART_HEIGHT - height) / 2, width, height)
}

/** The pattern for a project without a drawing: its letters, filled and outlined in turn. */
export const drawLetters = (
  context: CanvasRenderingContext2D,
  letters: string,
  getFont: (size: number) => string,
) => {
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.lineWidth = 9
  context.lineJoin = 'round'
  context.font = getFont(100)
  context.font = getFont(Math.min(250, (100 * 330) / context.measureText(letters).width))

  for (let place = 0; place < 8; place += 1) {
    const column = place % 4
    const row = Math.floor(place / 4)
    const x = 220 + column * 360
    const y = 210 + row * 270

    if ((column + row) % 2) {
      context.strokeText(letters, x, y)
    } else {
      context.fillText(letters, x, y)
    }
  }
}
