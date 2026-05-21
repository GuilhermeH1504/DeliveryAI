export interface Delivery {
  id: number
  cidade_origem: string
  uf_origem: string
  cidade_destino: string
  uf_destino: string
  status: 'transit' | 'done' | 'delay' | 'pending'
}

export interface DayVolume {
  dia: string
  total: number
}

export interface Carrier {
  nome: string
  total: number
  pct: number
}

export interface Prediction {
  rota: string
  dias: number
  conf: 'Alta' | 'Média' | 'Baixa'
}

export interface DashboardData {
  hoje: string
  total_entregas: number
  em_transito: number
  concluidas: number
  atrasadas: number
  entregas_recentes: Delivery[]
  volume_por_dia: DayVolume[]
  top_transportadoras: Carrier[]
  previsoes: Prediction[]
}

export interface ToastItem {
  id: number
  message: string
  icon: string
}
