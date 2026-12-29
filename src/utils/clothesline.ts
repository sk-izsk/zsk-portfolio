import { clamp, createFrameLoop, getPixelRatio } from '@utils/canvas'
import { drawImage, drawLetters, getClothColours, type PrintedSheet } from '@utils/clothArt'
import {
  COLUMNS,
  createSheet,
  getLineY,
  type Hand,
  PEG_COLUMNS,
  ROWS,
  SHEET_HEIGHT,
  SHEET_WIDTH,
  shiftSheet,
  stepSheet,
} from '@utils/clothSheet'
import type { GeniePoint } from '@utils/genie'
import { foldStrip, layPage } from '@utils/paperFold'
import { getInitials } from '@utils/projects'
import { displayFont, type Look, type Theme } from '@utils/theme'
import {
  BoxGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  DirectionalLight,
  DoubleSide,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Raycaster,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'

const STEP_MS = 1000 / 60
// From the middle of one sheet to the middle of the next.
const CLOTH_SPACING = 25
// Blank paper before the first project and after the last one.
const BLANKS_BEFORE = 2
const BLANKS_AFTER = 1
// How far the paper gives when it is pulled past its first or last page.
const PAPER_GIVE = 3
const WIND = 0.0026
// Off the cloth, so nothing reacts to the hand.
const AWAY = 1000
// Below this a press is a click, above it a drag.
const DRAG_START = 0.6
const PRINT_WIDTH = 1520
const PRINT_HEIGHT = 1072

export interface LinePaint {
  theme: Theme
  sheets: PrintedSheet[]
}

interface ClotheslineOptions {
  canvas: HTMLCanvasElement
  // Cloth hangs on a line. Paper is one long folded strip.
  look: Look
  sheetCount: number
  isCalm: boolean
  onSelect: (index: number) => void
  onOpen: (index: number, point: GeniePoint) => void
  // What a mouse can do at this spot, for the tag beside it.
  onHint: (hint: { action: 'drag' | 'open'; x: number; y: number } | null) => void
}

const HOLES_PER_PAGE = 19

// The holes along the edges of printer paper, and the dotted line where two pages tear apart.
const punch = (context: CanvasRenderingContext2D, colour: string) => {
  context.save()
  context.globalCompositeOperation = 'destination-out'
  for (let hole = 0; hole < HOLES_PER_PAGE; hole += 1) {
    const x = ((hole + 0.5) * PRINT_WIDTH) / HOLES_PER_PAGE

    for (const y of [38, PRINT_HEIGHT - 38]) {
      context.beginPath()
      context.arc(x, y, 15, 0, Math.PI * 2)
      context.fill()
    }
  }
  context.restore()
  context.strokeStyle = colour
  context.globalAlpha = 0.45
  context.lineWidth = 5
  context.lineCap = 'butt'
  context.setLineDash([16, 14])
  context.strokeRect(0, -10, PRINT_WIDTH, PRINT_HEIGHT + 20)
}

const printBlank = ({ theme }: LinePaint, isSoft: boolean) => {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  const { cloth, print } = getClothColours(theme, isSoft ? 3 : 0)

  canvas.width = PRINT_WIDTH
  canvas.height = PRINT_HEIGHT

  if (context) {
    context.fillStyle = cloth
    context.fillRect(0, 0, PRINT_WIDTH, PRINT_HEIGHT)
    punch(context, print)
  }

  return canvas
}

const printSheet = (index: number, { theme, sheets }: LinePaint) => {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  const { cloth, print } = getClothColours(theme, index)
  const { name, drawing } = sheets[index]

  canvas.width = PRINT_WIDTH
  canvas.height = PRINT_HEIGHT

  if (context) {
    const getFont = displayFont[theme.look]

    context.fillStyle = cloth
    context.fillRect(0, 0, PRINT_WIDTH, PRINT_HEIGHT)
    context.fillStyle = print
    context.strokeStyle = print
    context.save()
    if (drawing) {
      drawImage(context, drawing)
    } else {
      drawLetters(context, getInitials(name), getFont)
    }

    context.restore()
    context.textAlign = 'center'
    context.font = getFont(400)
    const size = Math.min(
      theme.look === 'fabric' ? 320 : 380,
      (400 * PRINT_WIDTH * 0.875) / context.measureText(name).width,
    )
    context.font = getFont(size)
    context.fillText(name, PRINT_WIDTH / 2, 790 + size * 0.36)

    if (theme.look === 'paper') {
      punch(context, print)
    }
  }

  return canvas
}

/** Hangs the projects on a line in 3D, or folds them into a paper strip. Throws when the browser has no WebGL. */
export const createClothesline = ({
  canvas,
  look,
  sheetCount,
  isCalm,
  onSelect,
  onOpen,
  onHint,
}: ClotheslineOptions) => {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  renderer.setPixelRatio(getPixelRatio())

  const isPaper = look === 'paper'
  const spacing = isPaper ? SHEET_WIDTH : CLOTH_SPACING
  // Only the sheet in view and its neighbours are worth moving.
  const near = spacing * (isPaper ? 3 : 1.9)
  const scene = new Scene()
  const camera = new PerspectiveCamera(28, 1, 1, 200)
  const sun = new DirectionalLight('#fff2e6', 2.5)

  sun.position.set(-14, 11, 30)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 22, bottom: -22, far: 90 })
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.08
  sun.shadow.radius = 6
  scene.add(new HemisphereLight('#ffffff', '#ffc4d2', 1.75), sun)

  // Only the shadow shows on the wall, so the sheets hang straight on the page.
  const wallMaterial = new ShadowMaterial()
  const wall = new Mesh(new PlaneGeometry(240, 90), wallMaterial)
  wall.position.z = isPaper ? -13 : -9
  wall.receiveShadow = true

  const ropePoints = Array.from({ length: 31 }, (_, index) => {
    const x = -60 + index * 4
    return new Vector3(x, getLineY(x), 0)
  })
  const rope = new Mesh(
    new TubeGeometry(new CatmullRomCurve3(ropePoints), 120, 0.09, 8),
    new MeshStandardMaterial({ color: '#fff4f2', roughness: 0.8 }),
  )
  rope.castShadow = true
  rope.visible = !isPaper
  scene.add(wall, rope)

  const pegGeometry = new BoxGeometry(0.34, 1.3, 0.5)
  const pegMaterial = new MeshStandardMaterial({ color: '#e0a254', roughness: 0.7 })

  const blanksBefore = isPaper ? BLANKS_BEFORE : 0
  const pageCount = sheetCount + (isPaper ? BLANKS_BEFORE + BLANKS_AFTER : 0)
  const pages = Array.from({ length: pageCount }, (_, page) => {
    const index = page - blanksBefore
    const geometry = new PlaneGeometry(SHEET_WIDTH, SHEET_HEIGHT, COLUMNS - 1, ROWS - 1)
    const material = new MeshStandardMaterial({
      roughness: 0.86,
      side: DoubleSide,
      // Cuts the holes out of the paper, and out of its shadow.
      alphaTest: isPaper ? 0.5 : 0,
    })
    const mesh = new Mesh(geometry, material)
    const pegs = (isPaper ? [] : PEG_COLUMNS).map(() => {
      const peg = new Mesh(pegGeometry, pegMaterial)
      peg.castShadow = true
      return peg
    })

    mesh.castShadow = true
    mesh.receiveShadow = true
    // Its points move, so the size Three.js measured at the start is wrong.
    mesh.frustumCulled = false
    scene.add(mesh, ...pegs)

    return {
      mesh,
      geometry,
      material,
      pegs,
      sheet: createSheet(geometry.attributes.position.array as Float32Array, index * spacing),
      centerX: index * spacing,
      isNear: true,
    }
  })

  // The pages with a project on them. On the clothesline that is all of them.
  const sheets = pages.slice(blanksBefore, blanksBefore + sheetCount)

  const raycaster = new Raycaster()
  const linePlane = new Plane(new Vector3(0, 0, 1), 0)
  const touched = new Vector3(AWAY, 0, 0)
  const hand: Hand = { x: AWAY, y: 0, speedX: 0, speedY: 0 }
  let width = 0
  let height = 0
  let selected = 0
  // How far the line has been pulled, and how far a finger is pulling it right now.
  let pulled = 0
  let slide = 0
  // For paper: how hard it is pulled.
  let tension = 0
  let pressedAt: number | null = null
  let time = 0
  let clock = 0
  let isUsed = false
  let settleTimer = 0

  const resize = () => {
    width = canvas.clientWidth
    height = canvas.clientHeight
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    // Far enough back for one whole sheet to fit on a narrow screen.
    const distance = Math.max(42, (SHEET_WIDTH / 2 + 1) / (0.2493 * camera.aspect))
    camera.position.set(0, -0.2, distance)
    camera.lookAt(0, -0.2, 0)
    camera.updateProjectionMatrix()
  }

  // A pull with nobody pulling, now and then, to show that the line can move.
  const getTug = () => {
    const sinceTug = (time - 1.5) % 6
    const isTugging = !isUsed && !isCalm && sinceTug > 0 && sinceTug < 1.4

    return isTugging ? 7 * Math.sin((Math.PI * sinceTug) / 1.4) ** 2 : 0
  }

  const step = () => {
    const before = pulled
    time += STEP_MS / 1000
    const wanted = selected * spacing + slide + getTug()
    const target = isPaper
      ? clamp(wanted, -PAPER_GIVE, (sheetCount - 1) * spacing + PAPER_GIVE)
      : wanted
    pulled += clamp(
      (target - pulled) * (isCalm ? 1 : 0.07),
      isCalm ? -Infinity : -0.75,
      isCalm ? Infinity : 0.75,
    )

    if (isPaper) {
      tension += (Math.min(1, Math.abs(pulled - before) / 0.75) - tension) * 0.1
      return
    }

    sheets.forEach((item, index) => {
      const centerX = index * spacing - pulled
      const wasNear = item.isNear

      item.isNear = Math.abs(centerX) < near

      if (!item.isNear) {
        return
      }

      // Most of a pull carries the whole sheet along. The rest is the swing that you see.
      shiftSheet(item.sheet, (centerX - item.centerX) * (wasNear && !isCalm ? 0.9 : 1))
      stepSheet(item.sheet, centerX, hand, time, index, isCalm ? 0 : WIND)
      item.centerX = centerX
    })

    hand.speedX *= 0.9
    hand.speedY *= 0.9
  }

  const draw = (now: number) => {
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
      resize()
    }

    const steps = Math.min(4, Math.floor((now - clock) / STEP_MS))
    // After a long pause, carry on from here instead of catching up.
    clock = steps === 4 ? now : clock + steps * STEP_MS

    for (let count = 0; count < steps; count += 1) {
      step()
    }

    if (isPaper) {
      const center = pulled / spacing + blanksBefore
      const folded = foldStrip(center, isCalm ? 0 : tension, pageCount)

      pages.forEach((item, index) => {
        const page = folded[index]
        item.isNear = Math.abs(index - center) * spacing < near

        if (item.isNear) {
          item.centerX = page.x
          layPage(item.sheet.points, page)
        }
      })
    }

    pages.forEach(({ mesh, geometry, pegs, sheet, isNear }) => {
      mesh.visible = isNear
      pegs.forEach((peg, index) => {
        const point = PEG_COLUMNS[index] * 3
        peg.visible = isNear
        peg.position.set(sheet.points[point], sheet.points[point + 1] + 0.1, 0)
      })

      if (isNear) {
        geometry.attributes.position.needsUpdate = true
        geometry.computeVertexNormals()
      }
    })
    renderer.render(scene, camera)

    return true
  }

  const loop = createFrameLoop(canvas, draw)

  const select = (index: number) => {
    isUsed = true

    if (isPaper) {
      pressedAt = null
      slide = 0
    }

    selected = clamp(index, 0, sheets.length - 1)
    onSelect(selected)
  }

  const settle = () => {
    const distance = slide
    slide = 0

    if (Math.abs(distance) > 2.5) {
      select(selected + Math.sign(distance) * Math.max(1, Math.round(Math.abs(distance) / spacing)))
    }
  }

  const aim = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect()
    const point = new Vector2(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      1 - ((event.clientY - box.top) / box.height) * 2,
    )

    raycaster.setFromCamera(point, camera)
    raycaster.ray.intersectPlane(linePlane, touched)
    hand.x = touched.x
    hand.y = touched.y
  }

  const findTouchedSheet = () =>
    touched.y > getLineY(0) - SHEET_HEIGHT - 1 && touched.y < getLineY(0) + 0.5
      ? sheets.findIndex(({ centerX }) => Math.abs(touched.x - centerX) < SHEET_WIDTH / 2)
      : -1

  const movePointer = (event: PointerEvent) => {
    const { x, y } = hand

    aim(event)

    // The browser can miss the release, and the strip would then follow the bare cursor.
    if (isPaper && pressedAt !== null && event.pointerType !== 'touch' && event.buttons === 0) {
      pressedAt = null
      settle()
    }

    if (x < AWAY) {
      hand.speedX = clamp(hand.speedX + hand.x - x, -3, 3)
      hand.speedY = clamp(hand.speedY + hand.y - y, -3, 3)
    }

    if (pressedAt !== null) {
      slide = pressedAt - hand.x
    }

    const isOverSelected = pressedAt === null && findTouchedSheet() === selected
    canvas.style.cursor = pressedAt === null ? (isOverSelected ? 'pointer' : 'grab') : 'grabbing'

    if (event.pointerType === 'mouse') {
      const box = canvas.getBoundingClientRect()
      onHint({
        action: isOverSelected ? 'open' : 'drag',
        x: event.clientX - box.left,
        y: event.clientY - box.top,
      })
    }
  }

  const press = (event: PointerEvent) => {
    if (isPaper && event.button !== 0) {
      return
    }

    aim(event)
    pressedAt = hand.x
    isUsed = true

    if (event.pointerType === 'mouse') {
      canvas.setPointerCapture(event.pointerId)
    }
  }

  const release = (event: PointerEvent) => {
    if (pressedAt === null) {
      return
    }

    const isDrag = event.type === 'pointercancel' || Math.abs(slide) > DRAG_START
    const index = findTouchedSheet()
    pressedAt = null

    if (isDrag) {
      settle()
      return
    }

    slide = 0

    if (index === selected) {
      onOpen(index, { x: event.clientX, y: event.clientY })
    } else if (index >= 0) {
      select(index)
    }
  }

  const leave = () => {
    onHint(null)

    if (pressedAt === null) {
      hand.x = AWAY
    }
  }

  // Sideways swipes on a trackpad pull the line. Up and down still scrolls the page.
  const wheel = (event: WheelEvent) => {
    const isSideways = event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)

    if (!isSideways) {
      return
    }

    event.preventDefault()
    isUsed = true
    slide = clamp(slide + (event.deltaX || event.deltaY) * 0.05, -spacing, spacing)
    window.clearTimeout(settleTimer)
    settleTimer = window.setTimeout(settle, 130)
  }

  const listeners = new AbortController()
  const { signal } = listeners
  canvas.addEventListener('pointermove', movePointer, { signal })
  canvas.addEventListener('pointerdown', press, { signal })
  canvas.addEventListener('pointerup', release, { signal })
  canvas.addEventListener('pointercancel', release, { signal })
  canvas.addEventListener('pointerleave', leave, { signal })
  canvas.addEventListener('wheel', wheel, { passive: false, signal })

  return {
    select,
    paint: (paint: LinePaint) => {
      const { isDark, color } = paint.theme

      wallMaterial.color.set(isDark ? '#000000' : color.deep)
      wallMaterial.opacity = isDark ? 0.4 : isPaper ? 0.3 : 0.22
      pages.forEach(({ material }, page) => {
        const index = page - blanksBefore
        const isBlank = index < 0 || index >= sheetCount
        const texture = new CanvasTexture(
          // The page beside the first project is soft, so the two don't run together.
          isBlank ? printBlank(paint, index === -1) : printSheet(index, paint),
        )

        texture.colorSpace = SRGBColorSpace
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
        material.map?.dispose()
        material.map = texture
        material.needsUpdate = true
      })
    },
    destroy: () => {
      listeners.abort()
      window.clearTimeout(settleTimer)
      loop.stop()
      pages.forEach(({ geometry, material }) => {
        geometry.dispose()
        material.map?.dispose()
        material.dispose()
      })
      ;[wall, rope].forEach(({ geometry, material }) => {
        geometry.dispose()
        material.dispose()
      })
      pegGeometry.dispose()
      pegMaterial.dispose()
      renderer.dispose()
    },
  }
}

export type Clothesline = ReturnType<typeof createClothesline>
