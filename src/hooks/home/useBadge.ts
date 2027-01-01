import { walkToFrom } from '@hooks/useWalkTo'
import { PAGES } from '@routes/paths'
import { createRope } from '@utils/badge/rope'
import { createFrameLoop } from '@utils/canvas'
import { canAnimate, NARROW_QUERY } from '@utils/media'
import { type RefObject, useLayoutEffect, useState } from 'react'

const ROPE_SEGMENTS = 14
const ROPE_SEGMENT_RATIO = 0.37
const PHONE_ROPE_LENGTH = 22
const DESKTOP_ANCHOR_Y = -6
const MIN_ANCHOR_MARGIN = 166
const ANCHOR_WIDTH_RATIO = 0.135
const PHONE_ANCHOR_X_RATIO = 0.68
const PHONE_ANCHOR_GAP = 10
const BADGE_OFFSET_Y = 4
const STRAP_END_OFFSET = 12
const PHONE_READER_CLEARANCE = 8
const NEAR_MIN_DISTANCE = 95
const NEAR_BADGE_RATIO = 0.75

const ROOM_IDS = ['projects', 'about', 'blog', 'contact'] as const
type DoorRoom = (typeof ROOM_IDS)[number]

interface ReaderTarget {
  room: DoorRoom
  path: string
  element: HTMLAnchorElement
  reader: HTMLElement
}

interface UseBadgeOptions {
  hostRef: RefObject<HTMLDivElement | null>
  badgeRef: RefObject<HTMLDivElement | null>
  strapRef: RefObject<SVGPathElement | null>
}

const isDoorRoom = (value: string | undefined): value is DoorRoom =>
  value !== undefined && ROOM_IDS.some((room) => room === value)

const getDoorPath = (room: DoorRoom) => PAGES.find((page) => page.id === room)?.path ?? '/'

const getStrapPath = (points: Float32Array, lastX: number, lastY: number) => {
  let path = `M${points[0]} ${points[1]}`

  for (let i = 1; i < ROPE_SEGMENTS; i += 1) {
    const x = points[i * 2]
    const y = points[i * 2 + 1]
    const nextX = points[(i + 1) * 2]
    const nextY = points[(i + 1) * 2 + 1]

    path += ` Q${x} ${y} ${(x + nextX) / 2} ${(y + nextY) / 2}`
  }

  return `${path} L${lastX} ${lastY + STRAP_END_OFFSET}`
}

export const useBadge = ({ hostRef, badgeRef, strapRef }: UseBadgeOptions) => {
  const [nearDoor, setNearDoor] = useState<DoorRoom | null>(null)

  useLayoutEffect(() => {
    const host = hostRef.current
    const badge = badgeRef.current
    const strap = strapRef.current
    const hall = host?.parentElement

    if (!host || !badge || !strap || !hall) {
      return
    }

    const fallback = hall.querySelector<HTMLElement>('[data-strap-fallback]')
    const readers: ReaderTarget[] = []

    for (const element of hall.querySelectorAll<HTMLAnchorElement>('a[data-room]')) {
      const room = element.dataset.room
      const reader = element.querySelector<HTMLElement>('[data-reader]')

      if (isDoorRoom(room) && reader) {
        readers.push({ room, path: getDoorPath(room), element, reader })
      }
    }

    let anchorX = 0
    let anchorY = 0
    let segment = 1
    let badgeWidth = 0
    let originX = 0
    let originY = 0
    let lastFrame = 0

    const measure = () => {
      const hallRect = hall.getBoundingClientRect()
      const phone = window.matchMedia(NARROW_QUERY).matches
      const width = hall.clientWidth
      const height = hall.clientHeight
      const badgeHeight = badge.offsetHeight

      badgeWidth = badge.offsetWidth
      anchorX = phone
        ? width * PHONE_ANCHOR_X_RATIO
        : width - Math.max(MIN_ANCHOR_MARGIN, width * ANCHOR_WIDTH_RATIO)

      let nextAnchorY = phone
        ? host.getBoundingClientRect().bottom - hallRect.top + PHONE_ANCHOR_GAP
        : DESKTOP_ANCHOR_Y

      if (phone && height > 0 && badgeHeight > 0) {
        let readerTop: number | null = null

        for (const target of readers) {
          const top = target.reader.getBoundingClientRect().top - hallRect.top

          if (top > 0 && (readerTop === null || top < readerTop)) {
            readerTop = top
          }
        }

        if (readerTop !== null) {
          const maxAnchorY =
            readerTop - badgeHeight - PHONE_ROPE_LENGTH + BADGE_OFFSET_Y - PHONE_READER_CLEARANCE

          nextAnchorY = Math.min(nextAnchorY, maxAnchorY)
        }
      }

      anchorY = nextAnchorY
      segment = (phone ? PHONE_ROPE_LENGTH : height * ROPE_SEGMENT_RATIO) / ROPE_SEGMENTS

      const containingBlock = badge.offsetParent

      if (containingBlock instanceof HTMLElement) {
        const rect = containingBlock.getBoundingClientRect()

        originX = rect.left - hallRect.left
        originY = rect.top - hallRect.top
      } else {
        originX = 0
        originY = 0
      }
    }

    const renderRest = () => {
      const lastY = anchorY + segment * ROPE_SEGMENTS

      badge.style.transform = `translate(${anchorX - badgeWidth / 2 - originX}px, ${lastY - BADGE_OFFSET_Y - originY}px) rotate(0rad)`
      strap.setAttribute('d', `M${anchorX} ${anchorY} L${anchorX} ${lastY + STRAP_END_OFFSET}`)
    }

    const renderRope = (rope: ReturnType<typeof createRope>) => {
      const points = rope.points
      const lastX = points[ROPE_SEGMENTS * 2]
      const lastY = points[ROPE_SEGMENTS * 2 + 1]

      badge.style.transform = `translate(${lastX - badgeWidth / 2 - originX}px, ${lastY - BADGE_OFFSET_Y - originY}px) rotate(${rope.angle}rad)`
      strap.setAttribute('d', getStrapPath(points, lastX, lastY))
    }

    badge.style.left = '0'
    badge.style.top = '0'
    if (fallback) {
      fallback.style.display = 'none'
    }

    measure()

    let rope: ReturnType<typeof createRope> | null = null
    let loop: ReturnType<typeof createFrameLoop> | null = null
    let resizeObserver: ResizeObserver | null = null
    let stopPointerListeners: (() => void) | null = null

    const update = () => {
      measure()

      if (rope) {
        rope.moveAnchor(anchorX, anchorY, segment)
        renderRope(rope)
        loop?.wake()
      } else {
        renderRest()
      }
    }

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(update)
      resizeObserver.observe(hall)
    }

    if (!canAnimate()) {
      renderRest()
    } else {
      const activeRope = createRope({
        anchorX,
        anchorY,
        segment,
        count: ROPE_SEGMENTS,
      })

      rope = activeRope

      const draw = (now: number) => {
        const elapsed = lastFrame ? now - lastFrame : 0

        lastFrame = now
        activeRope.step(elapsed)
        renderRope(activeRope)

        if (activeRope.isAtRest()) {
          lastFrame = 0
          return false
        }

        return true
      }

      loop = createFrameLoop(hall, draw)
      renderRope(activeRope)

      let activePointerId: number | null = null
      let grabOffsetX = 0
      let grabOffsetY = 0
      let isHolding = false
      let nearRoom: DoorRoom | null = null

      const onPointerDown = (event: PointerEvent) => {
        const hallRect = hall.getBoundingClientRect()
        const lastX = activeRope.points[ROPE_SEGMENTS * 2]
        const lastY = activeRope.points[ROPE_SEGMENTS * 2 + 1]

        activePointerId = event.pointerId
        isHolding = true
        grabOffsetX = event.clientX - hallRect.left - lastX
        grabOffsetY = event.clientY - hallRect.top - lastY
        badge.setPointerCapture(event.pointerId)
        activeRope.hold(lastX, lastY)
        loop?.wake()
      }

      const updateNear = () => {
        const badgeRect = badge.getBoundingClientRect()
        const centerX = badgeRect.left + badgeRect.width / 2
        const centerY = badgeRect.top + badgeRect.height / 2
        let best: DoorRoom | null = null
        let bestDistance = Math.max(NEAR_MIN_DISTANCE, badgeWidth * NEAR_BADGE_RATIO)

        for (const target of readers) {
          const rect = target.reader.getBoundingClientRect()
          const distance = Math.hypot(
            rect.left + rect.width / 2 - centerX,
            rect.top + rect.height / 2 - centerY,
          )

          if (distance < bestDistance) {
            bestDistance = distance
            best = target.room
          }
        }

        if (best !== nearRoom) {
          nearRoom = best
          setNearDoor(nearRoom)
        }
      }

      const onPointerMove = (event: PointerEvent) => {
        if (!isHolding || event.pointerId !== activePointerId) {
          return
        }

        const hallRect = hall.getBoundingClientRect()

        activeRope.hold(
          event.clientX - hallRect.left - grabOffsetX,
          event.clientY - hallRect.top - grabOffsetY,
        )
        updateNear()
        loop?.wake()
      }

      const drop = (event: PointerEvent) => {
        if (!isHolding || event.pointerId !== activePointerId) {
          return
        }

        isHolding = false
        activePointerId = null

        if (badge.hasPointerCapture(event.pointerId)) {
          badge.releasePointerCapture(event.pointerId)
        }

        activeRope.release()
        const targetRoom = nearRoom

        nearRoom = null
        setNearDoor(null)
        loop?.wake()

        if (targetRoom) {
          const target = readers.find((item) => item.room === targetRoom)

          if (target) {
            walkToFrom(target.path, target.room, target.element)
          }
        }
      }

      const onPointerUp = (event: PointerEvent) => drop(event)
      const onPointerCancel = (event: PointerEvent) => drop(event)

      badge.addEventListener('pointerdown', onPointerDown)
      badge.addEventListener('pointermove', onPointerMove)
      badge.addEventListener('pointerup', onPointerUp)
      badge.addEventListener('pointercancel', onPointerCancel)

      stopPointerListeners = () => {
        badge.removeEventListener('pointerdown', onPointerDown)
        badge.removeEventListener('pointermove', onPointerMove)
        badge.removeEventListener('pointerup', onPointerUp)
        badge.removeEventListener('pointercancel', onPointerCancel)

        if (activePointerId !== null && badge.hasPointerCapture(activePointerId)) {
          badge.releasePointerCapture(activePointerId)
        }
      }
    }

    return () => {
      resizeObserver?.disconnect()
      loop?.stop()
      stopPointerListeners?.()
      badge.style.left = ''
      badge.style.top = ''
      badge.style.transform = ''
      strap.removeAttribute('d')

      if (fallback) {
        fallback.style.display = ''
      }
    }
  }, [hostRef, badgeRef, strapRef])

  return nearDoor
}
