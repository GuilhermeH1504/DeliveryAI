import { useEffect } from 'react'
import {
  IconTruckDelivery,
  IconClock,
  IconCircleCheck,
  IconAlertCircle,
} from '@tabler/icons-react'

import { Topbar }          from './components/Topbar'
import { Sidebar }         from './components/Sidebar'
import { MetricCard }      from './components/MetricCard'
import { RecentDeliveries } from './components/RecentDeliveries'
import { VolumeChart }     from './components/VolumeChart'
import { TopCarriers }     from './components/TopCarriers'
import { AIPredictions }   from './components/AIPredictions'
import { ToastContainer, showToast } from './components/Toast'
import { ProgressBar }     from './components/ProgressBar'
import { mockData }        from './data/mock'

export default function App() {
  const d = mockData

  useEffect(() => {
    const t = setTimeout(() => showToast('Dashboard atualizado.', 'success'), 1000)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <ProgressBar />
      <ToastContainer />
      <Topbar username="Admin" />
      <Sidebar />

      <main className="main">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-sub">Visão geral das entregas — {d.hoje}</p>

        {/* Métricas */}
        <div className="metrics">
          <MetricCard
            label="Total de Entregas"
            value={d.total_entregas}
            delta="acumulado"
            deltaType="neutral"
            icon={<IconTruckDelivery size={14} stroke={1.6} style={{ color: 'var(--teal)' }} />}
            delay={0}
          />
          <MetricCard
            label="Em Trânsito"
            value={d.em_transito}
            delta="em andamento"
            deltaType="neutral"
            icon={<IconClock size={14} stroke={1.6} style={{ color: 'var(--blue)' }} />}
            delay={60}
          />
          <MetricCard
            label="Concluídas"
            value={d.concluidas}
            delta="entregues com sucesso"
            deltaType="up"
            icon={<IconCircleCheck size={14} stroke={1.6} style={{ color: 'var(--teal-dark)' }} />}
            delay={120}
          />
          <MetricCard
            label="Atrasadas"
            value={d.atrasadas}
            delta="requerem atenção"
            deltaType="down"
            icon={<IconAlertCircle size={14} stroke={1.6} style={{ color: 'var(--red)' }} />}
            delay={180}
          />
        </div>

        <div className="grid2">
          <RecentDeliveries deliveries={d.entregas_recentes} />
          <VolumeChart data={d.volume_por_dia} />
        </div>

        <div className="grid2">
          <TopCarriers carriers={d.top_transportadoras} />
          <AIPredictions predictions={d.previsoes} />
        </div>
      </main>
    </>
  )
}
