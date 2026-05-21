import { useEffect, useRef } from 'react'
import { useInView } from '../hooks/useInView'
import type { DayVolume } from '../types'

interface Props { data: DayVolume[] }

export function VolumeChart({ data }: Props) {
  const { ref, inView } = useInView()
  const animated = useRef(false)

  useEffect(() => {
    if (inView && !animated.current) {
      animated.current = true
      setTimeout(() => {
        document.querySelectorAll('.bar-col').forEach(b => b.classList.add('animated'))
      }, 100)
    }
  }, [inView])

  const max = Math.max(...data.map(d => d.total), 1)

  return (
    <div ref={ref} className={`card fade-up${inView ? ' visible' : ''}`} style={{ transitionDelay: '80ms' }}>
      <div className="card-header">
        <span className="card-title">Volume por dia (este mês)</span>
      </div>

      {data.length === 0 ? (
        <p style={{ fontSize: 12, color: 'var(--text-tertiary)', padding: '1rem 0' }}>Sem dados ainda</p>
      ) : (
        <>
          <div className="chart-bars">
            {data.map((d, i) => (
              <div key={d.dia} className="bar-col-wrap">
                <div
                  className="bar-col"
                  style={{
                    height: `${Math.round((d.total / max) * 90)}px`,
                    transitionDelay: `${i * 35}ms`,
                  }}
                  title={`${d.dia}: ${d.total} entregas`}
                />
              </div>
            ))}
          </div>
          <div className="chart-divider" />
          <div className="chart-labels">
            {data.map(d => (
              <div key={d.dia} className="bar-xlabel" style={{ flex: 1, textAlign: 'center' }}>
                {d.dia}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
