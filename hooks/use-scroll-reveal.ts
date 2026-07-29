import { useEffect, useRef } from "react"

interface ScrollRevealOptions {
  threshold?: number
  delay?: number
  duration?: number
}

export function useScrollReveal(options: ScrollRevealOptions = {}) {
  const { threshold = 0.1, delay = 0 } = options

  const elementRef = useRef<HTMLDivElement>(null)
  const hasRevealed = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRevealed.current) {
          hasRevealed.current = true
          elementRef.current?.classList.add("scroll-revealed")
        }
      },
      { threshold }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [threshold])

  return elementRef
}
