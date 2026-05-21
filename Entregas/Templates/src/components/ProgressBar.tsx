import { useEffect, useRef, useState } from 'react'

export function ProgressBar() {
  const [width, setWidth] = useState(0)
  const [visible, setVisible] = useState(true)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    timer.current = setInterval(() => {
      setWidth(w => {
        if (w >= 90) { if (timer.current) clearInterval(timer.current); return 90 }
        return w + Math.random() * 18
      })
    }, 80)

    const finish = () => {
      if (timer.current) clearInterval(timer.current)
      setWidth(100)
      setTimeout(() => setVisible(false), 400)
    }

    window.addEventListener('load', finish)
    setTimeout(finish, 1200)

    return () => { if (timer.current) clearInterval(timer.current); window.removeEventListener('load', finish) }
  }, [])

  if (!visible) return null

  return (
    <div
      className="progress-bar"
      style={{ width: `${width}%`, opacity: width >= 100 ? 0 : 1 }}
    />
  )
}
