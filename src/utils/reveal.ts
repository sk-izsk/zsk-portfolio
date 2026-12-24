/** Uncovers something in a circle that grows from the middle of a button until it fills the screen. */
export const growCircleFrom = ({ left, top, width, height }: DOMRect): Keyframe[] => {
  const center = `${left + width / 2}px ${top + height / 2}px`

  return [
    { clipPath: `circle(0 at ${center})` },
    { clipPath: `circle(${Math.hypot(window.innerWidth, window.innerHeight)}px at ${center})` },
  ]
}
