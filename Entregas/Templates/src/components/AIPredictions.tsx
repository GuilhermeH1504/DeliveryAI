import { BrainCircuit } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import type { Prediction } from '../types'

const confBadge: Record<Prediction['conf'], string> = {
  Alta:  'badge-done',
  Média: 'badge-pend',
  Baixa: 'badge-delay',
}

interface Props { predictions: Prediction[] }

export function AIPredictions({ predictions }: Props) {
  const { ref, inView } = useInView()

  return (
    <div ref={ref} className={`card fade-up${inView ? ' visible' : ''}`} style={{ transitionDelay: '80ms' }}>
      <div className="card-header">
        <span className="card-title">Previsões de IA</span>
        <a href="/previsoes/" className="card-action">Ver detalhes →</a>
      </div>
      <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>
        Dias estimados para entrega por rota
      </p>

      {predictions.length === 0 ? (
        <div className="empty">
          <BrainCircuit size={32} strokeWidth={1.2} style={{ display: 'block', margin: '0 auto 8px', opacity: 0.35 }} />
          Nenhuma previsão gerada ainda.
        </div>
      ) : (
        predictions.map(p => (
          <div key={p.rota} className="prev-row">
            <span>{p.rota}</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{p.dias} dias</span>
            <span className={`badge ${confBadge[p.conf]}`}>{p.conf}</span>
          </div>
        ))
      )}
    </div>
  )
}
