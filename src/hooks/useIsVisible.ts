import { type RefObject, useEffect, useState } from 'react'

export const useIsVisible = (ref: RefObject<Element | null>, threshold = 0) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!ref.current) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => setIsVisible(entries.at(-1)?.isIntersecting ?? false),
      { threshold },
    )

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [ref, threshold])

  return isVisible
}
