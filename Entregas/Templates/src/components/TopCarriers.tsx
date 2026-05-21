import { useInView } from '../hooks/useInView'
import { IconBuildingStore } from '@tabler/icons-react'
import type { Carrier } from '../types'

interface Props { carriers: Carrier[] }

export function TopCarriers({ carriers }: Props) {
  const { ref, inView } = useInView()

  return (
    <div ref={ref} className={`card fade-up${inView ? ' visible' : ''}`}>
      <div className="card-header">
        <span className="card-title">Top transportadoras</span>
      </div>

      {carriers.length === 0 ? (
        <div className="empty">
          <IconBuildingStore size={32} stroke={1.2} style={{ display: 'block', margin: '0 auto 8px', opacity: 0.35 }} />
          Nenhuma transportadora cadastrada.
        </div>
      ) : (
        carriers.map((c, i) => (
          <div key={c.nome} className="hbar-row">
            <span className="hbar-label">{c.nome}</span>
            <div className="hbar-track">
              <div
                className="hbar-fill"
                style={{
                  width: inView ? `${c.pct}%` : '0%',
                  transitionDelay: `${i * 80}ms`,
                }}
              />
            </div>
            <span className="hbar-count">{c.total}</span>
          </div>
        ))
      )}
    </div>
  )
}
