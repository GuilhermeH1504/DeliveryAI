import { Package } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import type { Delivery } from '../types'

const badgeMap: Record<Delivery['status'], { cls: string; label: string }> = {
  transit: { cls: 'badge-transit', label: 'Em trânsito' },
  done:    { cls: 'badge-done',    label: 'Concluída'   },
  delay:   { cls: 'badge-delay',   label: 'Atrasada'    },
  pending: { cls: 'badge-pend',    label: 'Pendente'    },
}

interface Props { deliveries: Delivery[] }

export function RecentDeliveries({ deliveries }: Props) {
  const { ref, inView } = useInView()

  return (
    <div ref={ref} className={`card fade-up${inView ? ' visible' : ''}`}>
      <div className="card-header">
        <span className="card-title">Entregas recentes</span>
        <a href="/entregas/" className="card-action">Ver todas →</a>
      </div>

      {deliveries.length === 0 ? (
        <div className="empty">
          <Package size={32} strokeWidth={1.2} style={{ display: 'block', margin: '0 auto 8px', opacity: 0.35 }} />
          Nenhuma entrega cadastrada ainda.
        </div>
      ) : (
        deliveries.map(d => {
          const badge = badgeMap[d.status]
          return (
            <div key={d.id} className="entrega-row">
              <div className="ent-icon" style={{ background: 'var(--teal-light)', color: 'var(--teal-dark)' }}>
                <Package size={16} strokeWidth={1.8} />
              </div>
              <div className="ent-info">
                <div className="ent-name">Pedido #{d.id}</div>
                <div className="ent-dest">
                  {d.cidade_origem}, {d.uf_origem} → {d.cidade_destino}, {d.uf_destino}
                </div>
              </div>
              <span className={`badge ${badge.cls}`}>{badge.label}</span>
            </div>
          )
        })
      )}
    </div>
  )
}
