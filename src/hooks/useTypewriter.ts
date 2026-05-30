import { useEffect, useState } from 'react'

interface UseTypewriterOptions {
  text: string
  speed?: number
  start?: boolean
}

export function useTypewriter({
  text,
  speed = 40,
  start = false,
}: UseTypewriterOptions) {
  const [displayText, setDisplayText] = useState('')

  useEffect(() => {
    if (!start) return

    setDisplayText('')
    let index = 0
    let timeoutId: ReturnType<typeof setTimeout>

    const type = () => {
      if (index < text.length) {
        setDisplayText(text.slice(0, index + 1))
        index += 1
        timeoutId = setTimeout(type, speed)
      }
    }

    type()

    return () => clearTimeout(timeoutId)
  }, [text, speed, start])

  return displayText
}
