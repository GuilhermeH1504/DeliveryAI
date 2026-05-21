import { useEffect, useRef, useState, useCallback } from 'react'
import { CheckCircle, Bell, Info, AlertTriangle } from 'lucide-react'

interface Toast { id: number; message: string; type: 'success' | 'info' | 'warning' | 'bell' }

const icons = {
  success: <CheckCircle size={15} />,
  info:    <Info size={15} />,
  warning: <AlertTriangle size={15} />,
  bell:    <Bell size={15} />,
}

let _showToast: ((msg: string, type?: Toast['type']) => void) | null = null
export const showToast = (msg: string, type: Toast['type'] = 'info') => _showToast?.(msg, type)

export function ToastContainer() {
  const [toasts, setToasts] = useState<(Toast & { out: boolean })[]>([])
  const counter = useRef(0)

  const add = useCallback((msg: string, type: Toast['type'] = 'info') => {
    const id = ++counter.current
    setToasts(p => [...p, { id, message: msg, type, out: false }])
    setTimeout(() => {
      setToasts(p => p.map(t => t.id === id ? { ...t, out: true } : t))
      setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 300)
    }, 3200)
  }, [])

  useEffect(() => { _showToast = add; return () => { _showToast = null } }, [add])

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.out ? 'out' : ''}`}>
          {icons[t.type]}
          {t.message}
        </div>
      ))}
    </div>
  )
}
