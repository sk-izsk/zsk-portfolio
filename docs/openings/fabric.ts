import { clamp, easeInOut, fitCanvas, seededRandom } from '@utils/canvas'
import { createHomeCloth, darken, getThreadWidth } from '@utils/homeCloth'
import { dayLevels } from '@utils/homeDays'
import { layoutHome, MARK_INKS, MARK_SIZE } from '@utils/homeShapes'
import { themes } from '@utils/theme'

const $ = (id: string) => document.getElementById(id)!
const stage = $('stage')
const canvas = $('c') as HTMLCanvasElement
const g = canvas.getContext('2d')!
const TAU = Math.PI * 2
const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
const out = (p: number) => 1 - (1 - p) ** 3

let theme: any = themes.sky
let W = 0,
  H = 0,
  phone = false,
  t = 0,
  last = 0,
  speed = 1,
  raf = 0,
  landed = false
let layout: ReturnType<typeof layoutHome>
let cloth: ReturnType<typeof createHomeCloth>
let calm = matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- a small real fluid ---------- */
// mapX and mapY remember where the dye in each cell came from, so its edges stay crisp.
let NX = 0,
  NY = 0,
  C = 16
let u: Float32Array, v: Float32Array, u2: Float32Array, v2: Float32Array, pr: Float32Array
let dv: Float32Array, mapX: Float32Array, mapY: Float32Array, tmpX: Float32Array, tmpY: Float32Array
const makeFluid = () => {
  NX = phone ? 48 : 84
  C = W / (NX - 2)
  NY = Math.ceil(H / C) + 2
  ;[u, v, u2, v2, pr, dv, mapX, mapY, tmpX, tmpY] = Array.from(
    { length: 10 },
    () => new Float32Array(NX * NY),
  )
  for (let k = 0; k < NX * NY; k++) {
    mapX[k] = tmpX[k] = ((k % NX) - 0.5) * C
    mapY[k] = tmpY[k] = (Math.floor(k / NX) - 0.5) * C
  }
}
const read = (a: Float32Array, px: number, py: number) => {
  const x = clamp(px, 0.5, NX - 1.5),
    y = clamp(py, 0.5, NY - 1.5)
  const i = Math.floor(x),
    j = Math.floor(y),
    s = x - i,
    q = y - j,
    k = j * NX + i
  return (a[k] * (1 - s) + a[k + 1] * s) * (1 - q) + (a[k + NX] * (1 - s) + a[k + NX + 1] * s) * q
}
const push = (x: number, y: number, vx: number, vy: number, rad: number) => {
  const cx = x / C + 0.5,
    cy = y / C + 0.5
  for (let j = Math.max(1, Math.floor(cy - rad * 2.5)); j < Math.min(NY - 1, cy + rad * 2.5); j++) {
    for (
      let i = Math.max(1, Math.floor(cx - rad * 2.5));
      i < Math.min(NX - 1, cx + rad * 2.5);
      i++
    ) {
      const f = Math.exp(-((i - cx) ** 2 + (j - cy) ** 2) / (rad * rad)),
        k = j * NX + i
      u[k] += vx * f
      v[k] += vy * f
    }
  }
}
const each = (work: (k: number, i: number, j: number) => void) => {
  for (let j = 1; j < NY - 1; j++) {
    for (let i = 1; i < NX - 1; i++) {
      work(j * NX + i, i, j)
    }
  }
}
const flow = (dt: number) => {
  const move = (from: Float32Array, to: Float32Array, keep: number) =>
    each((k, i, j) => {
      to[k] = read(from, i - u[k] * dt, j - v[k] * dt) * keep
    })
  const keep = Math.exp(-0.5 * dt)
  move(u, u2, keep)
  move(v, v2, keep)
  ;[u, u2] = [u2, u]
  ;[v, v2] = [v2, v]
  each((k) => {
    dv[k] = (u[k + 1] - u[k - 1] + v[k + NX] - v[k - NX]) / 2
    pr[k] = 0
  })
  for (let n = 0; n < 18; n++) {
    each((k) => {
      pr[k] = (pr[k - 1] + pr[k + 1] + pr[k - NX] + pr[k + NX] - dv[k]) / 4
    })
  }
  each((k) => {
    u[k] -= (pr[k + 1] - pr[k - 1]) / 2
    v[k] -= (pr[k + NX] - pr[k - NX]) / 2
  })
  move(mapX, tmpX, 1)
  move(mapY, tmpY, 1)
  ;[mapX, tmpX] = [tmpX, mapX]
  ;[mapY, tmpY] = [tmpY, mapY]
}

/* ---------- dye that lives in the threads of the cloth ---------- */
const getDyes = (): Array<string | null> => {
  const { ink, light, hot, extra, accent } = theme.inks
  return [extra, light, hot, null, accent, light, theme.isDark ? ink : '#1d4fc4']
}
const bandWidth = () => (phone ? 21 : 31)
const drawDye = (reach: number, gone: number) => {
  const cell = layout.cells[0],
    w = bandWidth()
  const dyes = getDyes()
  const paths = new Map<string, Path2D>()
  const left = (layout.origin.x % cell) - cell,
    top = (layout.origin.y % cell) - cell
  for (let row = 0; top + row * cell < H; row++) {
    const y = top + (row + 0.5) * cell
    for (let column = 0; left + column * cell < W; column++) {
      // Thread by thread the dye leaves the cloth, at the moment the loose threads lift off.
      const stays = 1 - clamp(gone * 1.5 - seededRandom(row * 91 + column) * 0.5)
      if (!stays) {
        continue
      }
      const x = left + (column + 0.5) * cell,
        gx = x / C + 0.5,
        gy = y / C + 0.5
      // Dye creeps along single threads, which frays its edge.
      const fray = (seededRandom(row * 7.3) + seededRandom(column * 5.1 + 40) - 1) * cell * 0.9
      const d = Math.hypot(read(mapX, gx, gy) - W / 2, read(mapY, gx, gy) - H / 2) + fray
      if (d > reach) {
        continue
      }
      const band = Math.max(0, d) / w,
        dye = dyes[Math.floor(band + 0.5) % dyes.length]
      if (!dye) {
        continue
      }
      const f = (band + 0.5) % 1
      const soaked = clamp(Math.min(f, 1 - f) * 4 + 0.35) * clamp(((reach - d) / w) * 2) * stays
      // Over and under: every other thread runs the other way and lies a shade lower.
      const across = (row + column) % 2 === 0
      const colour = across ? dye : darken(dye)
      const long = cell * 1.02,
        thick = cell * 0.9 * soaked
      if (thick < 0.4) {
        continue
      }
      let path = paths.get(colour)
      if (!path) {
        paths.set(colour, (path = new Path2D()))
      }
      if (across) {
        path.rect(x - long / 2, y - thick / 2, long, thick)
      } else {
        path.rect(x - thick / 2, y - long / 2, thick, long)
      }
    }
  }
  for (const [colour, path] of paths) {
    g.fillStyle = colour
    g.fill(path)
  }
}

// Where each day lies in the dye, and the colour it takes from there.
const fromX = new Float32Array(dayLevels.length),
  fromY = new Float32Array(dayLevels.length)
let soaked: string[] = []
const scatter = (reach: number) => {
  soaked = []
  dayLevels.forEach((_, day) => {
    const a = seededRandom(day) * TAU,
      d = Math.sqrt(seededRandom(day + 1)) * reach * 0.97
    fromX[day] = W / 2 + Math.cos(a) * d
    fromY[day] = H / 2 + Math.sin(a) * d
  })
}
const carry = (dt: number) =>
  dayLevels.forEach((_, day) => {
    const gx = fromX[day] / C + 0.5,
      gy = fromY[day] / C + 0.5
    fromX[day] = clamp(fromX[day] + read(u, gx, gy) * C * dt, 4, W - 4)
    fromY[day] = clamp(fromY[day] + read(v, gx, gy) * C * dt, 4, H - 4)
  })
const soak = () => {
  const dyes = getDyes(),
    face = layout.shapes[0]
  soaked = dayLevels.map((_, day) => {
    const gx = fromX[day] / C + 0.5,
      gy = fromY[day] / C + 0.5
    const band = Math.hypot(read(mapX, gx, gy) - W / 2, read(mapY, gx, gy) - H / 2) / bandWidth()
    return (
      dyes[Math.floor(band + 0.5) % dyes.length] ?? theme.inks[MARK_INKS[face[day * MARK_SIZE + 4]]]
    )
  })
}

const drawStitches = (gather: number) => {
  const face = layout.shapes[0],
    cell = layout.cells[0]
  const loose = new Map<string, Path2D>()
  const line = (colour: string, x: number, y: number, angle: number, arm: number) => {
    let path = loose.get(colour)
    if (!path) {
      loose.set(colour, (path = new Path2D()))
    }
    path.moveTo(x - Math.cos(angle) * arm, y - Math.sin(angle) * arm)
    path.lineTo(x + Math.cos(angle) * arm, y + Math.sin(angle) * arm)
  }
  for (let day = 0; day < dayLevels.length; day++) {
    const at = day * MARK_SIZE,
      radius = face[at + 3]
    if (radius < 0.4) {
      continue
    }
    const p = easeInOut(clamp(gather * 1.5 - seededRandom(day + 3) * 0.5))
    if (!p) {
      continue
    }
    const x = face[at],
      y = face[at + 1]
    if (p === 1) {
      const spot = cloth.getSpot(x, y)
      cloth.stampStitch(face[at + 4], x + cloth.slidesX[spot], y + cloth.slidesY[spot], radius)
      continue
    }
    // In the air a stitch is one loose thread. It opens into a cross when it lands, as on the site.
    const flight = Math.sin(p * Math.PI),
      dx = x - fromX[day],
      dy = y - fromY[day]
    const curl = flight * (0.16 + seededRandom(day + 6) * 0.22)
    const px = fromX[day] + dx * p - dy * curl,
      py = fromY[day] + dy * p + dx * curl - flight * 26
    const spin = flight * (seededRandom(day + 2) - 0.5) * 5,
      opening = (Math.PI / 4) * (1 - flight)
    const arm = radius * 1.36 * (1 + flight * 0.9)
    const colour = p < 0.62 ? soaked[day] : theme.inks[MARK_INKS[face[at + 4]]]
    line(darken(colour), px, py, spin + opening, arm)
    line(colour, px, py, spin - opening, arm)
  }
  g.lineCap = 'round'
  g.lineWidth = getThreadWidth(cell)
  for (const [colour, path] of loose) {
    g.strokeStyle = colour
    g.stroke(path)
  }
}

const shade = () => {
  g.globalAlpha = 0.45
  cloth.drawShade()
  g.globalAlpha = 1
}

const setup = () => {
  W = canvas.clientWidth
  H = canvas.clientHeight
  phone = innerWidth <= 760
  fitCanvas(canvas, g)
  layout = layoutHome({
    width: W,
    height: H,
    look: 'fabric',
    isDark: theme.isDark,
    isPhone: phone,
    lastWord: '?',
    jobNames: { fusion: '', guiker: '', swiftConnect: '', ownBuilds: '' },
  })
  cloth = createHomeCloth({
    context: g,
    width: W,
    height: H,
    cell: layout.cells[0],
    origin: layout.origin,
    inks: MARK_INKS.map((name) => theme.inks[name]),
    isDark: theme.isDark,
    isPhone: phone,
    isCalm: calm,
  })
  makeFluid()
  scatter(Math.min(W, H) * (phone ? 0.52 : 0.44))
}

const END = 4.2
const draw = (dt: number, now: number) => {
  const reach = Math.min(W, H) * (phone ? 0.52 : 0.44)
  g.clearRect(0, 0, W, H)
  if (!landed) {
    const k = dt * 60
    // Every drop that lands makes the cloth ripple.
    for (let n = 0; n < 6; n++) {
      const hit = 0.35 + n * 0.14
      if (t >= hit && t - dt < hit) {
        cloth.push(W / 2, H / 2, 16)
      }
    }
    if (t > 0.8 && t < 2.35) {
      const force = k * Math.sin(span(t, 0.8, 2.35) * Math.PI) * 2.5 * (reach / C / 21.7)
      for (const [x, y, dir] of [
        [-0.62, -0.1, 1],
        [-0.2, 0.5, -1],
        [0.02, -0.42, 1],
        [0.45, 0.42, 1],
        [0.66, -0.3, -1],
      ]) {
        for (let n = 0; n < 8; n++) {
          const a = (n * TAU) / 8
          push(
            W / 2 + x * reach * 1.15 + Math.cos(a) * 0.23 * reach,
            H / 2 + y * reach * 1.15 + Math.sin(a) * 0.23 * reach,
            -Math.sin(a) * force * dir,
            Math.cos(a) * force * dir,
            (0.1 * reach) / C,
          )
        }
      }
    }
    if (t > 0.35) {
      flow(dt)
    }
    if (t > 0.35 && t < 2.3) {
      carry(dt)
    }
    if (t >= 2.3 && !soaked.length) {
      soak()
    }
  }
  cloth.move(now, Math.max(landed ? 1 : 0, Math.round(dt * 60)))
  cloth.drawGround()
  const gather = landed ? 1 : span(t, 2.3, 4)
  if (!landed && t > 0.35) {
    const q = span(t, 0.35, 1.2)
    drawDye(reach * (q < 1 ? (Math.floor(q * 6) + out((q * 6) % 1)) / 6 : 1), span(t, 2.3, 3.2))
  }
  if (!landed && t < 0.35) {
    const p = t / 0.35
    g.fillStyle = theme.inks.extra
    g.beginPath()
    g.ellipse(W / 2, -30 + (H / 2 + 30) * p * p, 9, 9 + 7 * p, 0, 0, TAU)
    g.fill()
  }
  drawStitches(gather)
  shade()
  if (t > 3.6) {
    show(true)
  }
}

const show = (on: boolean) => stage.classList.toggle('in', on)
const land = () => {
  landed = true
  show(true)
  wake()
}
const frame = (now: number) => {
  raf = 0
  const dt = Math.min(0.034, (now - (last || now)) / 1000) * (landed ? 1 : speed)
  last = now
  if (!landed) {
    t += dt
  }
  draw(dt, now)
  if (!landed && t > END) {
    land()
  }
  if (!calm) {
    wake()
  }
}
const wake = () => {
  raf ||= requestAnimationFrame(frame)
}
const play = () => {
  calm = false
  landed = false
  t = 0
  last = 0
  show(false)
  setup()
  wake()
}
const paint = () => {
  const s = document.documentElement.style
  s.setProperty('--ground', theme.color.ground)
  s.setProperty('--ink', theme.color.ink)
  s.setProperty('--on', theme.color.onInk)
}

const hand = { x: 0, y: 0, on: false }
canvas.addEventListener('pointermove', (event) => {
  const box = canvas.getBoundingClientRect(),
    x = event.clientX - box.left,
    y = event.clientY - box.top
  if (hand.on && !calm) {
    cloth.push(x, y, Math.min(9, Math.hypot(x - hand.x, y - hand.y) * 0.3))
  }
  Object.assign(hand, { x, y, on: true })
})
canvas.addEventListener('pointerleave', () => {
  hand.on = false
})
canvas.addEventListener('pointerdown', () => {
  if (!landed) {
    land()
  }
})
$('replay').addEventListener('click', play)
$('slow').addEventListener('click', () => {
  speed = speed === 1 ? 0.35 : 1
  $('slow').setAttribute('aria-pressed', String(speed !== 1))
  play()
})
$('colour').addEventListener('click', () => {
  theme = theme.isDark ? themes.sky : themes.navy
  $('colour').setAttribute('aria-pressed', String(theme.isDark))
  paint()
  play()
})
const sizes = new ResizeObserver(() => {
  if (canvas.clientWidth !== W || canvas.clientHeight !== H) {
    setup()
    wake()
  }
})
paint()
void document.fonts
  .load('400 40px "Bowlby One"')
  .catch(() => undefined)
  .then(() => {
    setup()
    sizes.observe(canvas)
    if (calm) {
      land()
    } else {
      play()
    }
  })
