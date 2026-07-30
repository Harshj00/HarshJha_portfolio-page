'use client'

import { useState, useCallback } from 'react'

const CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'

export function useTextScramble(text: string, isScrambling: boolean = true) {
  const [displayText, setDisplayText] = useState(text)

  const scrambleEffect = useCallback(() => {
    if (!isScrambling) {
      setDisplayText(text)
      return
    }

    let iteration = 0
    const maxIterations = text.length

    const interval = setInterval(() => {
      const scrambled = text
        .split('')
        .map((char, index) => {
          if (index < iteration) {
            return char
          }
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join('')

      setDisplayText(scrambled)
      iteration++

      if (iteration > maxIterations) {
        clearInterval(interval)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [text, isScrambling])

  return { displayText, scrambleEffect }
}
