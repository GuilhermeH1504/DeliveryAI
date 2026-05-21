import { useInView } from '../hooks/useInView'
import { useCounter } from '../hooks/useCounter'

interface Props {
  label: string
  value: number
  delta: string
  deltaType: 'up' | 'down' | 'neutral'
  icon: React.ReactNode
  delay?: number
}

export function MetricCard({ label, value, delta, deltaType, icon, delay = 0 }: Props) {
  const { ref, inView } = useInView()
  const count = inView ? value : 0
  const displayed = useCounter(count, 900, delay)

  return (
    <div
      ref={ref}
      className={`metric fade-up${inView ? ' visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="metric-label">
        {icon}
        {label}
      </div>
      <div className="metric-value">{displayed.toLocaleString('pt-BR')}</div>
      <div className={`metric-delta delta-${deltaType}`}>{delta}</div>
    </div>
  )
}
