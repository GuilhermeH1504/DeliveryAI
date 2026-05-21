import { useEffect, useRef, useState } from 'react'

export function useCounter(target: number, duration = 900, delay = 0) {
  const [value, setValue] = useState(0)
  const raf = useRef<number>(0)

  useEffect(() => {
    const ease = (t: number) => 1 - Math.pow(1 - t, 3)
    let startTime: number | null = null

    const timeout = setTimeout(() => {
      const step = (now: number) => {
        if (!startTime) startTime = now
        const elapsed = now - startTime
        const t = Math.min(elapsed / duration, 1)
        setValue(Math.round(ease(t) * target))
        if (t < 1) raf.current = requestAnimationFrame(step)
      }
      raf.current = requestAnimationFrame(step)
    }, delay)

    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(raf.current)
    }
  }, [target, duration, delay])

  return value
}
